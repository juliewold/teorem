import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import MagicMock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts/seo"))
import indexnow as ix


def sitemap(paths):
    entries = "".join(f"<url><loc>{ix.SITE}{path}</loc></url>" for path in paths)
    return f'<urlset xmlns="{ix.NS[1:-1]}">{entries}</urlset>'.encode()


class DeploymentTest(unittest.TestCase):
    def test_public_changes(self):
        with TemporaryDirectory() as directory:
            dist = Path(directory)
            (dist / "fag").mkdir()
            (dist / "sitemap.xml").write_bytes(sitemap(["/", "/fag/", "/fag/new/", "/login/"]))
            (dist / "index.html").write_bytes(b'<script src="/assets/new.js"></script>')
            (dist / "fag/index.html").write_bytes(b"new catalog")
            live = {
                ix.SITE + "/sitemap.xml": sitemap(["/", "/fag/", "/fag/old/", "/fag/old/lesson/"]),
                ix.SITE + "/": b'<script src="/assets/old.js"></script>',
                ix.SITE + "/fag/": b"old catalog",
            }
            self.assertEqual(ix.changed_urls(dist, live.__getitem__),
                             [ix.SITE + path for path in ("/fag/", "/fag/new/", "/fag/old/")])

    @patch.object(ix, "urlopen")
    def test_submission(self, send):
        send.return_value.__enter__.return_value = MagicMock(status=202)
        urls = [ix.SITE + "/fag/"]
        ix.submit(urls)
        request = send.call_args.args[0]
        self.assertEqual(request.get_method(), "POST")
        payload = json.loads(request.data)
        self.assertEqual(payload["urlList"], urls)
        self.assertEqual(payload["host"], "teorem.no")
        self.assertTrue(Path("public", payload["key"] + ".txt").is_file())
        for invalid in [ix.SITE + "/fag/x/private/", ix.SITE + "/?token=x", "https://other.example/"]:
            with self.assertRaises(ValueError):
                ix.submit([invalid])
        send.assert_called_once()


if __name__ == "__main__":
    unittest.main()
