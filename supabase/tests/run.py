#!/usr/bin/env python3
"""Builds the complete Teorem database from an empty one, in an isolated local stack, and tests it.

    python3 supabase/tests/run.py                                  # build and test, as CI does
    python3 supabase/tests/run.py --compare-production <ref>       # also compare the structure with production
    python3 supabase/tests/run.py --keep                           # leave the stack running afterwards

Needs Docker, the Supabase CLI and psql. The stack is its own project with its own ports, so it never touches
another local database. All data is synthetic. The script applies migrations to 127.0.0.1 only. The comparison
sends one read-only query to production, and is refused in CI.
"""
import argparse
import csv
import io
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
SUPABASE = HERE.parent
DB_URL = "postgresql://postgres:postgres@127.0.0.1:58422/postgres"
# The service versions production ran on 2026-12-22. An older Auth or Storage has other tables and rules.
VERSIONS = {"gotrue-version": "v2.199.0", "storage-version": "v1.100.1-version.1", "postgres-version": "17.6.1.141"}
STRUCTURE = (HERE / "structure.sql").read_text()

# The child processes get no Supabase access token, project reference or database address from the caller.
ENV = {k: v for k, v in os.environ.items() if not k.startswith(("SUPABASE_", "PG", "POSTGRES", "DATABASE_"))}
RESULTS = []


def run(command, **kwargs):
    return subprocess.run([str(c) for c in command], env={**ENV, **kwargs.pop("env", {})}, text=True, capture_output=True, **kwargs)


def psql(*args, stop=True):
    return run(["psql", DB_URL, "-X", "-q", *(["-v", "ON_ERROR_STOP=1"] if stop else []), *args])


def hide_keys(text):
    return re.sub(r"eyJ[\w.-]+|sb_(secret|publishable)_\w+", "<key>", text)


def last_lines(result, n=15):
    return hide_keys("\n".join((result.stdout + result.stderr).strip().splitlines()[-n:]))


def record(name, ok, detail=""):
    RESULTS.append(ok)
    print(f"{'ok  ' if ok else 'FAIL'}  {name}", flush=True)
    if not ok and detail:
        print("      " + detail.replace("\n", "\n      "), flush=True)


def rows(text):
    return {(r["kind"], r["name"]): r["definition"] for r in csv.DictReader(io.StringIO(text))}


def structure():
    result = psql("--csv", "-c", STRUCTURE)
    if result.returncode:
        sys.exit("could not read the structure:\n" + last_lines(result))
    return rows(result.stdout)


def differences(expected, actual, label_expected, label_actual):
    lines = [f"only in {label_expected}: {' '.join(k)}" for k in expected.keys() - actual.keys()]
    lines += [f"only in {label_actual}: {' '.join(k)}" for k in actual.keys() - expected.keys()]
    lines += [f"different: {' '.join(k)}" for k in expected.keys() & actual.keys() if expected[k] != actual[k]]
    return sorted(lines)


def row_counts():
    query = """SELECT string_agg(format('SELECT %L AS t, count(*) AS n FROM %I.%I', nspname || '.' || relname, nspname, relname), ' UNION ALL ' ORDER BY 1)
               FROM pg_class c JOIN pg_namespace n ON n.oid = relnamespace
               WHERE relkind = 'r' AND (nspname IN ('public', 'private', 'study_access') OR (nspname, relname) IN (('auth', 'users'), ('storage', 'objects')))"""
    return psql("-At", "-c", psql("-At", "-c", query).stdout).stdout


def versions():
    return [f.name.split("_")[0] for f in sorted((SUPABASE / "migrations").glob("*.sql"))]


def check_build(workdir):
    applied = psql("-At", "-c", "SELECT version FROM supabase_migrations.schema_migrations ORDER BY version").stdout.split()
    record(f"all {len(versions())} migrations applied to an empty database", applied == versions(), f"applied: {applied}")


def check_baseline_guard(workdir):
    """The baseline must refuse a database in use, also in tools that continue after an error."""
    baseline = next((SUPABASE / "migrations").glob("*_baseline.sql"))
    before = structure(), row_counts()
    for label, stop in (("stops at the first error", True), ("continues after errors", False)):
        result = psql("-f", baseline, stop=stop)
        refused = "only for an empty database" in result.stderr
        record(f"baseline refuses a database in use (tool that {label})", refused and (structure(), row_counts()) == before, last_lines(result, 3))
    # As in production today: the structure exists, but no history says that the baseline is applied.
    psql("-c", "ALTER TABLE supabase_migrations.schema_migrations RENAME TO kept")
    result = run(["supabase", "migration", "up", "--workdir", workdir])
    record("baseline refuses a database without migration history (Supabase CLI)",
           result.returncode != 0 and "only for an empty database" in result.stdout + result.stderr and (structure(), row_counts()) == before, last_lines(result, 3))
    psql("-c", "DROP TABLE IF EXISTS supabase_migrations.schema_migrations; ALTER TABLE supabase_migrations.kept RENAME TO schema_migrations")
    result = psql("-f", SUPABASE / "seed.sql")
    record("synthetic seed refuses a database in use", "only for a new, empty test database" in result.stderr, last_lines(result, 3))


def check_sql(folder):
    for path in sorted((HERE / folder).glob("*.sql")):
        before = row_counts()
        result = psql("-f", path)
        record(f"{folder}/{path.name}", result.returncode == 0, last_lines(result))
        if row_counts() != before:
            record(f"{folder}/{path.name} leaves no rows", False)


def check_access(workdir):
    status = run(["supabase", "status", "-o", "env", "--workdir", workdir])
    env_file = workdir / "local.env"
    env_file.touch(mode=0o600)
    env_file.write_text(status.stdout)
    for path in sorted((HERE / "access").glob("*.py")):
        result = run([sys.executable, path, env_file], env={"SECURITY_TEST_DB_URL": DB_URL, "PSQL": shutil.which("psql")})
        summary = (result.stdout.strip().splitlines() or [""])[-1].strip("= ")
        failed = "\n".join(line for line in result.stdout.splitlines() if line.startswith("FAIL"))
        record(f"access/{path.name}: {summary}", result.returncode == 0, hide_keys(failed or last_lines(result)))


def compare_production(ref, local):
    result = subprocess.run(["supabase", "db", "query", f"--remote={ref}", "--read-only", "-o", "csv", "--file", HERE / "structure.sql"], text=True, capture_output=True)
    if result.returncode:
        return record("structure equals production", False, "could not read production: " + last_lines(result, 3))
    production = rows(result.stdout)
    diff = differences(production, local, "production", "the new database")
    counts = Counter(kind for kind, _ in production)
    record(f"structure equals production ({len(production)} objects)", not diff and len(production) > 500, "\n".join(diff[:40]))
    print("      " + ", ".join(f"{kind} {n}" for kind, n in sorted(counts.items())))


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--compare-production", metavar="REF", help="project reference; read-only, refused in CI")
    parser.add_argument("--keep", action="store_true", help="leave the stack running")
    args = parser.parse_args()
    if args.compare_production and os.environ.get("CI"):
        sys.exit("refused: CI must never connect to production")
    missing = [tool for tool in ("docker", "supabase", "psql") if not shutil.which(tool)]
    if missing:
        sys.exit("missing: " + ", ".join(missing))

    workdir = Path(tempfile.mkdtemp(prefix="teorem-database-test-"))
    target = workdir / "supabase"
    (target / ".temp").mkdir(parents=True)
    shutil.copy(HERE / "config.toml", target)
    shutil.copy(SUPABASE / "seed.sql", target)
    shutil.copytree(SUPABASE / "migrations", target / "migrations")
    for name, version in VERSIONS.items():
        (target / ".temp" / name).write_text(version)

    def stop():
        run(["supabase", "stop", "--no-backup", "--workdir", workdir])

    try:
        stop()  # leftovers from an interrupted run of this same test project
        print("Building the database from empty ...", flush=True)
        started = run(["supabase", "start", "--workdir", workdir])
        if started.returncode:
            sys.exit("the database could not be built:\n" + last_lines(started, 25))
        check_build(workdir)
        built = structure()
        if args.compare_production:
            compare_production(args.compare_production, built)
        check_baseline_guard(workdir)
        check_sql("rules")
        check_sql("behaviour")
        check_access(workdir)
        left = differences(built, structure(), "the new database", "the database after the tests")
        record("tests leave the structure unchanged", not left, "\n".join(left[:20]))
    finally:
        if args.keep:
            print(f"The stack is still running. Stop it with: supabase stop --no-backup --workdir {workdir}")
        else:
            stop()
            shutil.rmtree(workdir, ignore_errors=True)
    failed = RESULTS.count(False)
    print(f"{len(RESULTS) - failed} ok, {failed} failed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
