#!/usr/bin/env python3
"""Restore a backup into an EMPTY LOCAL Supabase stack and prove that the result equals the backup.

Usage: restore_test.py <opened backup folder> <workdir of the local stack>

The script only talks to 127.0.0.1 and refuses a stack that already has users or application tables.
The steps are the same as for a new hosted project, see docs/drift/backup-and-restore.md.
"""
import csv, hashlib, io, json, os, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from teorem_backup import HISTORY, MANAGED, check_contents, copy_blocks, fail, run  # noqa: E402

EMPTY = """select (select count(*) from auth.users) + (select count(*) from storage.buckets)
 + (select count(*) from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'public' and c.relkind = 'r')"""


class Local:
    def __init__(self, workdir):
        env = dict(line.split("=", 1) for line in run(["supabase", "status", "-o", "env", "--workdir", workdir]).splitlines() if "=" in line)
        env = {k: v.strip('"') for k, v in env.items()}
        self.workdir, self.db, self.api, self.service = workdir, env["DB_URL"], env["API_URL"], env["SERVICE_ROLE_KEY"]
        for url in (self.db, self.api):
            if urllib.parse.urlparse(url).hostname != "127.0.0.1":
                fail("Målet er ikke et lokalt testmiljø.")

    def psql(self, *args, **kw):
        return run(["psql", self.db, "-X", "-q", "-v", "ON_ERROR_STOP=1", *args], **kw)

    def rows(self, sql):
        return list(csv.DictReader(io.StringIO(self.psql("--csv", "-c", sql))))

    def storage(self, method, bucket, name, data=None, headers=None):
        url = f"{self.api}/storage/v1/object/{bucket}/{urllib.parse.quote(name)}"
        request = urllib.request.Request(url, data=data, method=method, headers={"apikey": self.service, "Authorization": f"Bearer {self.service}", **(headers or {})})
        with urllib.request.urlopen(request, timeout=60) as response:
            return response.read()


def restore_database(local, database):
    # One transaction: either everything is restored, or nothing.
    # A copy from before the migration history was registered has no history files.
    history = [arg for name in ("history-schema", "history-data") if (database / f"{name}.sql").exists() for arg in ("-f", database / f"{name}.sql")]
    local.psql("--single-transaction", "-f", database / "roles.sql",
               "-f", Path(__file__).parent / "before_restore.sql", "-f", database / "schema.sql", "-c", "set session_replication_role = replica",
               "-f", database / "data.sql", "-c", "set session_replication_role = origin", "-c", "set search_path = public",
               "-f", database / "managed.sql", *history)


def restore_files(local, storage):
    objects = json.loads((storage / "objects.json").read_text())

    def upload(o):
        local.storage("POST", o["bucket_id"], o["name"], (storage / o["bucket_id"] / o["name"]).read_bytes(),
                      {"Content-Type": o["mimetype"], "Cache-Control": o["cache_control"], "x-upsert": "true"})
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(upload, objects))
    return objects


def stable_objects(rows, sql_file):
    header = next(line for line in open(sql_file, encoding="utf-8") if line.startswith('COPY "storage"."objects" '))
    columns = [c.strip(' "') for c in header[header.index("(") + 1:header.index(")")].split(",")]
    changed = {"version", "updated_at", "last_accessed_at", "metadata"}
    result = []
    for row in rows:
        fields = dict(zip(columns, row.rstrip("\n").split("\t")))
        metadata = json.loads(fields["metadata"].replace("\\\\", "\\"))
        result.append("\t".join([*(v for k, v in fields.items() if k not in changed), *(str(metadata[k]) for k in ("size", "mimetype", "cacheControl"))]))
    return result


def compare_database(local, database):
    differences = []
    with tempfile.TemporaryDirectory(prefix="teorem-compare-") as folder:
        for name, flags in (("schema", []), ("data", ["--data-only", "--use-copy"])):
            run(["supabase", "db", "dump", *flags, "--file", Path(folder) / f"{name}.sql", "--workdir", local.workdir])
        want, got = copy_blocks(database / "data.sql"), copy_blocks(Path(folder) / "data.sql")
        if (database / "history-data.sql").exists():
            run(["supabase", "db", "dump", "--schema", HISTORY, "--data-only", "--use-copy", "--file", Path(folder) / "history-data.sql", "--workdir", local.workdir])
            want.update(copy_blocks(database / "history-data.sql"))
            got.update(copy_blocks(Path(folder) / "history-data.sql"))
        # An upload gives the file a new version and new timestamps. Everything else in storage.objects must be equal.
        for blocks, source in ((want, database), (got, Path(folder))):
            blocks["storage.objects"] = stable_objects(blocks["storage.objects"], source / "data.sql")
        for table in sorted(want.keys() | got.keys()):
            a, b = sorted(want.get(table, [])), sorted(got.get(table, []))
            if a != b:
                differences.append(f"data {table}: {len(a)} rader i kopien, {len(b)} gjenopprettet, {len(set(a) - set(b))} avviker")
        a, b = ({line for line in f.read_text().splitlines() if line.strip() and not line.startswith("--")} for f in (database / "schema.sql", Path(folder) / "schema.sql"))
        differences += [f"skjema mangler: {x[:160]}" for x in sorted(a - b)[:10]] + [f"skjema ekstra: {x[:160]}" for x in sorted(b - a)[:10]]
    managed = "\n".join(r["ddl"] for r in local.rows(MANAGED)) + "\n"
    if managed != (database / "managed.sql").read_text():
        differences.append("regler eller triggere i auth/storage avviker")
    return sum(map(len, want.values())), len(want), differences


def compare_files(local, storage, objects):
    def same(o):
        want = hashlib.sha256((storage / o["bucket_id"] / o["name"]).read_bytes()).digest()
        return want == hashlib.sha256(local.storage("GET", f"authenticated/{o['bucket_id']}", o["name"])).digest()
    with ThreadPoolExecutor(6) as pool:
        return [f"fil avviker: {o['bucket_id']}/{o['name']}" for o, ok in zip(objects, pool.map(same, objects)) if not ok]


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    backup, local = Path(sys.argv[1]), Local(sys.argv[2])
    if next(iter(local.rows(EMPTY)[0].values())) != "0":
        fail("Målet er ikke tomt. Bruk et nytt, tomt testmiljø.")
    print(f"{check_contents(backup)} filer i kopien stemmer med sjekksummene")
    start = time.time()
    restore_database(local, backup / "database")
    print(f"Database gjenopprettet på {time.time() - start:.0f} s")
    start = time.time()
    objects = restore_files(local, backup / "storage")
    print(f"Storage gjenopprettet på {time.time() - start:.0f} s: {len(objects)} filer")
    rows, tables, differences = compare_database(local, backup / "database")
    differences += compare_files(local, backup / "storage", objects)
    print(f"Sammenlignet {tables} tabeller, {rows} rader og {len(objects)} filer")
    if differences:
        fail("Avvik:\n  " + "\n  ".join(differences[:40]))
    print("Gjenopprettingen er lik kopien.")


if __name__ == "__main__":
    main()
