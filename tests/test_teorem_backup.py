"""Run: python3 tests/test_teorem_backup.py  (no network, no keychain, no real data)"""
import hashlib, os, sys, tempfile, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts" / "backup"))
import teorem_backup as backup  # noqa: E402

DUMP = '''SET x = 1;
COPY "public"."notes" ("id", "content") FROM stdin;
1\tCOPY "not"."a table" ("x") FROM stdin;
2\tb
\\.


COPY "storage"."buckets_vectors" ("id") FROM stdin;
\\.


SELECT 1;
'''


class FakeRemote:
    """A database with one ordinary table. The ordinary export leaves out every table in `other`, as the CLI does."""
    def __init__(self, **other):
        self.other = {name.replace("__", "."): rows for name, rows in other.items()}

    def query(self, sql):
        return [{"tab": t, "rows": n} for t, n in {"public.notes": 2, **self.other}.items()] if sql == backup.ROW_COUNTS else []

    def cli(self, *args):
        text = DUMP if "--data-only" in args else ""
        if "--schema" in args and text:
            table = next(t for t in self.other if t.startswith("supabase_migrations."))
            schema, name = table.split(".")
            text = f'COPY "{schema}"."{name}" ("version") FROM stdin;\n20261222000000\n\\.\n'
        Path(args[-1]).write_text(text)


class BackupTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.dir = Path(temp.name)

    def write(self, name, data):
        path = self.dir / name
        path.write_bytes(data)
        return path

    def test_rows_are_counted_and_empty_tables_removed(self):
        path = self.write("data.sql", DUMP.encode())
        self.assertEqual({t: len(r) for t, r in backup.copy_blocks(path).items()}, {"public.notes": 2, "storage.buckets_vectors": 0})
        backup.drop_empty_blocks(path)
        self.assertEqual({t: len(r) for t, r in backup.copy_blocks(path).items()}, {"public.notes": 2})
        self.assertTrue(path.read_text().endswith("SELECT 1;\n"))

    def export(self, **other):
        problems = []
        rows = backup.export_database(FakeRemote(**other), self.dir / "database", problems)
        return rows, problems, (self.dir / "database" / "history-data.sql").exists()

    def test_migration_history_is_exported(self):
        rows, problems, history = self.export(supabase_migrations__schema_migrations=1, auth__schema_migrations=85)
        self.assertEqual((rows["supabase_migrations.schema_migrations"], problems, history), (1, [], True))

    def test_incomplete_migration_history_is_reported(self):
        self.assertEqual(len(self.export(supabase_migrations__schema_migrations=2)[1]), 1)

    def test_database_without_migration_history(self):
        rows, problems, history = self.export(storage__migrations=84)
        self.assertEqual((sorted(rows), problems, history), (["public.notes", "storage.buckets_vectors"], [], False))

    def test_table_left_out_of_the_export_is_reported(self):
        self.assertIn("public.old_migrations", self.export(public__old_migrations=3)[1][0])

    def test_truncated_export_is_refused(self):
        with self.assertRaises(SystemExit):
            backup.copy_blocks(self.write("data.sql", DUMP[:90].encode()))

    def test_file_checksums(self):
        data = os.urandom((5 << 20) + 10)
        path = self.write("a.pdf", data)
        parts = hashlib.md5(hashlib.md5(data[:5 << 20]).digest() + hashlib.md5(data[5 << 20:]).digest()).hexdigest()
        self.assertTrue(backup.etag_matches(path, hashlib.md5(data).hexdigest()))
        self.assertTrue(backup.etag_matches(path, f"{parts}-2"))
        path.write_bytes(data[:-1] + b"x")
        self.assertFalse(backup.etag_matches(path, hashlib.md5(data).hexdigest()))
        self.assertFalse(backup.etag_matches(path, f"{parts}-2"))

    def test_changed_missing_and_extra_files_are_found(self):
        self.write("a", b"1"), self.write("b", b"2")
        backup.write_checksums(self.dir)
        self.assertEqual(backup.check_contents(self.dir), 2)
        for change in (lambda: self.write("a", b"x"), lambda: (self.write("a", b"1"), (self.dir / "b").unlink()), lambda: (self.write("b", b"2"), self.write("c", b"3"))):
            change()
            with self.assertRaises(SystemExit):
                backup.check_contents(self.dir)

    def test_only_own_expired_copies_are_deleted(self):
        now, day = 1_800_000_000, 86400
        for name, age in (("teorem-old.sparseimage", 36), ("teorem-old.sha256", 36), ("teorem-recent.sparseimage", 34), ("teorem-new.sparseimage", 99), ("eget-dokument.pdf", 99)):
            os.utime(self.write(name, b""), (now - age * day,) * 2)
        self.assertEqual(backup.prune(self.dir, self.dir / "teorem-new.sparseimage", now), ["teorem-old.sparseimage"])
        self.assertEqual(sorted(p.name for p in self.dir.iterdir()), ["eget-dokument.pdf", "teorem-new.sparseimage", "teorem-recent.sparseimage"])


if __name__ == "__main__":
    unittest.main()
