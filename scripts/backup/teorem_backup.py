#!/usr/bin/env python3
"""Encrypted backup of Teorem: database, Storage, the private content store and the code history.

Commands (see docs/drift/backup-and-restore.md):
  init     create the settings file and an encryption key in the macOS keychain
  backup   make a new encrypted backup, check that it is complete, and delete copies older than 35 days
  verify   open a backup read-only and check every file against its checksum
  open     mount a backup read-only (close it with: hdiutil detach <folder>)
  list     show the backups and warn when the newest is too old

Production is only read. Nothing is uploaded anywhere. Uses macOS tools, the Supabase CLI and Python only.
"""
import argparse, csv, datetime as dt, hashlib, io, json, os, re, subprocess, sys, tempfile, time
from collections import Counter
from pathlib import Path

HOME = Path(os.environ.get("TEOREM_BACKUP_HOME", Path.home() / ".teorem-backup"))
SETTINGS = HOME / "settings.json"
KEYCHAIN_ITEM = "teorem-backup"
BUCKETS = ("pdfs", "note-images", "private-notes")
# Which migrations have run. The CLI leaves this table out of the ordinary export, so it gets its own files.
HISTORY = "supabase_migrations"
# Supabase's own services create and fill these. They are the only tables that may be left out without a warning.
SERVICE_TABLES = {"auth.schema_migrations", "storage.migrations", "supabase_functions.migrations"}
WARN_DAYS = 8
KEEP_DAYS = 35  # the privacy notice describes this limit; it applies only to copies made by this tool
MULTIPART_MB = (5, 6, 8, 10, 15, 16, 32, 50, 64)

ROW_COUNTS = """select n.nspname||'.'||c.relname as tab,
 (xpath('/row/c/text()', query_to_xml(format('select count(*) c from %I.%I', n.nspname, c.relname), false, true, '')))[1]::text as rows
 from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where c.relkind = 'r' and n.nspname !~ '^pg_' and n.nspname not in ('information_schema','realtime','vault','extensions') order by 1"""
OBJECTS = """select bucket_id, name, metadata->>'size' as size, trim(both '"' from metadata->>'eTag') as etag,
 metadata->>'mimetype' as mimetype, metadata->>'cacheControl' as cache_control from storage.objects order by 1, 2"""
# Policies and triggers that Teorem owns in schemas the CLI leaves out of the schema export.
MANAGED = """select ddl from (
 select 1 as o, format('CREATE POLICY %I ON %I.%I AS %s FOR %s TO %s%s%s;', policyname, schemaname, tablename, permissive, cmd,
   (select string_agg(quote_ident(r), ', ') from unnest(roles) r),
   coalesce(' USING ('||qual||')', ''), coalesce(' WITH CHECK ('||with_check||')', '')) as ddl
 from pg_policies where schemaname in ('auth', 'storage')
 union all
 select 2, pg_get_triggerdef(t.oid)||';' from pg_trigger t
 join pg_class c on c.oid = t.tgrelid join pg_namespace n on n.oid = c.relnamespace
 join pg_proc p on p.oid = t.tgfoid join pg_namespace f on f.oid = p.pronamespace
 where not t.tgisinternal and n.nspname in ('auth', 'storage') and f.nspname not in ('auth', 'storage')) s order by o, ddl"""


def fail(message):
    sys.exit(f"FEIL: {message}")


def run(args, **kw):
    r = subprocess.run([str(a) for a in args], capture_output=True, text=True, **kw)
    if r.returncode:
        err = r.stderr.strip() or r.stdout
        fail(f"{Path(str(args[0])).name} {args[1] if len(args) > 1 else ''} stoppet: {err.strip()[-600:]}")
    return r.stdout


def settings():
    if not SETTINGS.exists():
        fail("Innstillinger mangler. Kjør «init» først.")
    s = json.loads(SETTINGS.read_text())
    return {k: Path(v).expanduser() if k in ("target", "content", "repo") else v for k, v in s.items()}


def key():
    r = subprocess.run(["security", "find-generic-password", "-s", KEYCHAIN_ITEM, "-w"], capture_output=True, text=True)
    if r.returncode:
        fail(f"Fant ikke krypteringsnøkkelen «{KEYCHAIN_ITEM}» i nøkkelringen.")
    return r.stdout.strip()


def attach(image, mount, readonly):
    subprocess.run(["hdiutil", "attach", "-quiet", "-stdinpass", "-nobrowse", "-owners", "on", "-mountpoint", str(mount)]
                   + (["-readonly"] if readonly else []) + [str(image)], input=key(), text=True, check=True)


def detach(mount):
    for _ in range(5):
        if subprocess.run(["hdiutil", "detach", "-quiet", str(mount)]).returncode == 0:
            return
        time.sleep(2)
    fail(f"Klarte ikke å lukke {mount}. Lukk den med «hdiutil detach».")


def digest(path, algorithm="sha256"):
    with open(path, "rb") as f:
        return hashlib.file_digest(f, algorithm).hexdigest() if hasattr(hashlib, "file_digest") else _digest(f, algorithm)


def _digest(f, algorithm):
    h = hashlib.new(algorithm)
    while block := f.read(1 << 20):
        h.update(block)
    return h.hexdigest()


def etag_matches(path, etag):
    """Storage reports MD5 for ordinary uploads and an MD5 of part MD5s for multipart uploads."""
    if "-" not in etag:
        return digest(path, "md5") == etag
    parts = int(etag.split("-")[1])
    data = path.read_bytes()
    for size in (mb << 20 for mb in MULTIPART_MB):
        blocks = [data[i:i + size] for i in range(0, len(data), size)]
        if len(blocks) == parts:
            joined = b"".join(hashlib.md5(b).digest() for b in blocks)
            if f"{hashlib.md5(joined).hexdigest()}-{parts}" == etag:
                return True
    return False


def copy_blocks(sql_file):
    """Rows per table in a COPY-format export."""
    tables, current = {}, None
    with open(sql_file, encoding="utf-8", newline="\n") as f:
        for line in f:
            if current is None:
                m = re.match(r'COPY "([^"]+)"\."([^"]+)" ', line)
                if m:
                    current = tables.setdefault(f"{m[1]}.{m[2]}", [])
            elif line == "\\.\n":
                current = None
            else:
                current.append(line)
    if current is not None:
        fail(f"{sql_file} er avkortet.")
    return tables


def drop_empty_blocks(sql_file):
    """Remove COPY blocks without rows. Supabase refuses even an empty COPY to some of its own tables on restore."""
    lines, kept, i = sql_file.read_text(encoding="utf-8").split("\n"), [], 0
    inside = False
    while i < len(lines):
        if not inside and lines[i].startswith('COPY "') and lines[i + 1] == "\\.":
            i += 2
            continue
        inside = lines[i] != "\\." if inside else lines[i].startswith('COPY "')
        kept.append(lines[i])
        i += 1
    sql_file.write_text("\n".join(kept), encoding="utf-8")


class Remote:
    def __init__(self, ref, repo):
        self.ref, self.repo = ref, repo

    def cli(self, *args):
        return run(["supabase", *args, f"--remote={self.ref}"], cwd=self.repo)

    def query(self, sql):
        return list(csv.DictReader(io.StringIO(self.cli("db", "query", sql, "--read-only", "-o", "csv"))))


def cmd_init(args):
    HOME.mkdir(mode=0o700, exist_ok=True)
    if not SETTINGS.exists():
        if not args.ref:
            fail("Oppgi prosjektreferansen med --ref.")
        SETTINGS.write_text(json.dumps({"project_ref": args.ref, "target": args.target, "content": args.content, "repo": args.repo}, indent=2) + "\n")
        SETTINGS.chmod(0o600)
    target = settings()["target"]
    target.mkdir(mode=0o700, exist_ok=True)
    found = subprocess.run(["security", "find-generic-password", "-s", KEYCHAIN_ITEM], capture_output=True).returncode == 0
    if not found:
        secret = run(["openssl", "rand", "-hex", "32"]).strip()
        # Through stdin, so the key never appears in the process list.
        run(["security", "-i"], input=f'add-generic-password -a teorem -s {KEYCHAIN_ITEM} -l "Teorem sikkerhetskopi" -w {secret}\n')
        if key() != secret:
            fail("Nøkkelen ble ikke lagret riktig.")
    print(f"Klar. Kopiene lagres i {target}. Nøkkelen «{KEYCHAIN_ITEM}» ligger i nøkkelringen.")
    print("VIKTIG: lagre nøkkelen også i en passordbehandler. Uten den kan ingen kopi åpnes.")


def export_database(remote, folder, problems):
    folder.mkdir()
    before = {r["tab"]: int(r["rows"]) for r in remote.query(ROW_COUNTS)}
    for name, flags in (("roles", ["--role-only"]), ("schema", []), ("data", ["--data-only", "--use-copy"])):
        remote.cli("db", "dump", *flags, "--file", folder / f"{name}.sql")
    (folder / "managed.sql").write_text("\n".join(r["ddl"] for r in remote.query(MANAGED)) + "\n")
    after = {r["tab"]: int(r["rows"]) for r in remote.query(ROW_COUNTS)}
    exported = {t: len(rows) for t, rows in copy_blocks(folder / "data.sql").items()}
    if any(t.startswith(f"{HISTORY}.") for t in after):
        for name, flags in (("history-schema", []), ("history-data", ["--data-only", "--use-copy"])):
            remote.cli("db", "dump", "--schema", HISTORY, *flags, "--file", folder / f"{name}.sql")
        exported.update({t: len(rows) for t, rows in copy_blocks(folder / "history-data.sql").items()})
    drop_empty_blocks(folder / "data.sql")
    if {t: len(rows) for t, rows in copy_blocks(folder / "data.sql").items()} != {t: n for t, n in exported.items() if n and not t.startswith(f"{HISTORY}.")}:
        problems.append("data.sql ble endret under klargjøringen")
    skipped = {t: n for t, n in after.items() if t not in exported}
    for table, rows in exported.items():
        low, high = sorted((before.get(table, 0), after.get(table, 0)))
        if not low <= rows <= high:
            problems.append(f"{table}: {rows} rader i kopien, {high} i databasen")
    for table, rows in skipped.items():
        if rows and table not in SERVICE_TABLES:
            problems.append(f"{table}: {rows} rader er ikke med i kopien")
    (folder / "row-counts.json").write_text(json.dumps({"exported": exported, "not_exported": skipped}, indent=1))
    return exported


def export_storage(remote, folder, problems):
    folder.mkdir()
    before = remote.query(OBJECTS)
    for bucket in BUCKETS:
        if not any(o["bucket_id"] == bucket for o in before):
            continue  # an empty bucket has nothing to copy, and the CLI stops on it
        remote.cli("storage", "cp", "-r", f"ss:///{bucket}", folder, "-j", "8", "--experimental")
    objects = remote.query(OBJECTS)
    (folder / "objects.json").write_text(json.dumps(objects, indent=1, ensure_ascii=False))
    if unknown := {o["bucket_id"] for o in objects} - set(BUCKETS):
        problems.append(f"bøtter uten kopi: {sorted(unknown)}")
    known_before = {(o["bucket_id"], o["name"], o["etag"]) for o in before}
    for o in objects:
        path = folder / o["bucket_id"] / o["name"]
        if (o["bucket_id"], o["name"], o["etag"]) not in known_before:
            problems.append(f"{o['bucket_id']}/{o['name']} ble endret under kopieringen, kjør på nytt")
        elif not path.is_file():
            problems.append(f"mangler: {o['bucket_id']}/{o['name']}")
        elif path.stat().st_size != int(o["size"]) or not etag_matches(path, o["etag"]):
            problems.append(f"feil innhold: {o['bucket_id']}/{o['name']}")
    files = sum(1 for b in BUCKETS for p in (folder / b).rglob("*") if p.is_file())
    if files != len(objects):
        problems.append(f"{files} filer i kopien, {len(objects)} i Storage")
    return {b: {"files": sum(o["bucket_id"] == b for o in objects), "bytes": sum(int(o["size"]) for o in objects if o["bucket_id"] == b)} for b in BUCKETS}


def export_repository(source, bundle, problems):
    if dirty := run(["git", "-C", source, "status", "--porcelain"]).strip():
        problems.append(f"{source} har {len(dirty.splitlines())} filer som ikke er lagret i Git, og de er ikke med")
    run(["git", "-C", source, "bundle", "create", bundle, "--all"])
    run(["git", "-C", source, "bundle", "verify", bundle])
    return run(["git", "-C", source, "rev-parse", "HEAD"]).strip()


def export_config(remote, folder):
    """Auth and API settings as a config file. The CLI writes secrets as hashes, never in clear text."""
    with tempfile.TemporaryDirectory() as work:
        run(["supabase", "init", "--workdir", work], input="", cwd=work)
        run(["supabase", "config", "pull", f"--remote={remote.ref}", "--workdir", work, "--yes"], cwd=work)
        for path in Path(work, "supabase").glob("config.*"):
            (folder / path.name).write_bytes(path.read_bytes())


def cmd_backup(args):
    s, started = settings(), time.time()
    remote = Remote(s["project_ref"], s["repo"])
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    finished = s["target"] / f"teorem-{stamp}.sparseimage"
    image = finished.with_name(f"UFULLSTENDIG-{stamp}.sparseimage")  # renamed only when every check has passed
    os.umask(0o077)
    mount = Path(tempfile.mkdtemp(prefix="teorem-backup-"))
    problems = []
    # Everything is written straight into the encrypted image, so no readable copy is left on the disk.
    subprocess.run(["hdiutil", "create", "-quiet", "-size", "20g", "-type", "SPARSE", "-fs", "APFS", "-encryption", "AES-256",
                    "-stdinpass", "-volname", f"Teorem {stamp}", str(image)], input=key(), text=True, check=True)
    attach(image, mount, readonly=False)
    try:
        rows = export_database(remote, mount / "database", problems)
        print(f"Database: {len(rows)} tabeller, {sum(rows.values())} rader")
        storage = export_storage(remote, mount / "storage", problems)
        for bucket, info in storage.items():
            print(f"Storage {bucket}: {info['files']} filer, {info['bytes'] / 1e6:.1f} MB")
        git = mount / "git"
        git.mkdir()
        heads = {n: export_repository(s[n], git / f"{n}.bundle", problems) for n in ("content", "repo")}
        print("Git: innholdslageret og kodelageret, med full historikk")
        (mount / "config").mkdir()
        export_config(remote, mount / "config")
        (mount / "summary.json").write_text(json.dumps({"created": stamp, "tables": len(rows), "rows": sum(rows.values()),
                                                        "storage": storage, "git": heads, "problems": problems}, indent=1))
        write_checksums(mount)
    finally:
        detach(mount)
        mount.rmdir()
    if problems:
        fail("Kopien er ikke fullstendig:\n  " + "\n  ".join(problems[:30]))
    image = image.rename(finished)
    image.chmod(0o400)
    image.with_suffix(".sha256").write_text(f"{digest(image)}  {image.name}\n")
    print(f"Ferdig på {time.time() - started:.0f} s: {image} ({image.stat().st_size / 1e6:.0f} MB, kryptert)")
    for name in prune(s["target"], image):
        print(f"Slettet kopi eldre enn {KEEP_DAYS} dager: {name}")


def prune(target, keep, now=None):
    """Delete this tool's own copies past the limit. The copy just made is always kept, other files are never touched."""
    now = now or time.time()
    removed = []
    for image in sorted([*target.glob("teorem-*.sparseimage"), *target.glob("UFULLSTENDIG-*.sparseimage")]):
        if image != keep and now - image.stat().st_mtime > KEEP_DAYS * 86400:
            image.unlink()
            image.with_suffix(".sha256").unlink(missing_ok=True)
            removed.append(image.name)
    return removed


def payload(mount):
    return sorted(p for p in mount.rglob("*") if p.is_file() and p.name != "SHA256SUMS" and not p.relative_to(mount).parts[0].startswith("."))


def write_checksums(mount):
    (mount / "SHA256SUMS").write_text("".join(f"{digest(p)}  {p.relative_to(mount)}\n" for p in payload(mount)))


def newest(target):
    images = sorted(target.glob("teorem-*.sparseimage"))
    return images[-1] if images else fail("Fant ingen sikkerhetskopi.")


def check_contents(mount):
    expected = dict(reversed(line.rstrip("\n").split("  ", 1)) for line in open(mount / "SHA256SUMS", encoding="utf-8"))
    found = {str(p.relative_to(mount)): digest(p) for p in payload(mount)}
    if expected != found:
        bad = [n for n in expected.keys() | found.keys() if expected.get(n) != found.get(n)]
        fail(f"{len(bad)} filer avviker, for eksempel {sorted(bad)[:5]}")
    return len(found)


def cmd_verify(args):
    image = Path(args.image) if args.image else newest(settings()["target"])
    recorded = image.with_suffix(".sha256")
    if recorded.exists() and recorded.read_text().split()[0] != digest(image):
        fail(f"{image.name} er endret eller skadet.")
    mount = Path(tempfile.mkdtemp(prefix="teorem-verify-"))
    attach(image, mount, readonly=True)
    try:
        count = check_contents(mount)
        for name in ("content", "repo"):
            with tempfile.TemporaryDirectory() as empty:
                run(["git", "clone", "-q", "--mirror", mount / "git" / f"{name}.bundle", Path(empty) / "clone"])
                run(["git", "-C", Path(empty) / "clone", "fsck", "--full"])
        print(f"{image.name}: {count} filer stemmer, og begge Git-lagrene kan hentes ut.")
        print((mount / "summary.json").read_text())
    finally:
        detach(mount)
        mount.rmdir()


def cmd_open(args):
    image = Path(args.image) if args.image else newest(settings()["target"])
    mount = Path(args.mount or tempfile.mkdtemp(prefix="teorem-open-"))
    mount.mkdir(exist_ok=True)
    attach(image, mount, readonly=True)
    print(mount)


def cmd_list(args):
    target = settings()["target"]
    for image in sorted(target.glob("*.sparseimage")):
        print(f"{image.name}  {image.stat().st_size / 1e6:.0f} MB")
    age = (time.time() - newest(target).stat().st_mtime) / 86400
    print(f"Nyeste fullstendige kopi er {age:.1f} dager gammel.")
    if age > WARN_DAYS:
        fail(f"Det er mer enn {WARN_DAYS} dager siden sist. Kjør «backup».")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)
    init = sub.add_parser("init")
    init.add_argument("--ref")
    init.add_argument("--target", default="~/Teorem-sikkerhetskopier")
    init.add_argument("--content", default="~/Teorem-innhold")
    init.add_argument("--repo", default=str(Path(__file__).resolve().parents[2]))
    sub.add_parser("backup")
    sub.add_parser("verify").add_argument("image", nargs="?")
    opened = sub.add_parser("open")
    opened.add_argument("image", nargs="?")
    opened.add_argument("--mount")
    sub.add_parser("list")
    args = parser.parse_args()
    {"init": cmd_init, "backup": cmd_backup, "verify": cmd_verify, "open": cmd_open, "list": cmd_list}[args.command](args)


if __name__ == "__main__":
    main()
