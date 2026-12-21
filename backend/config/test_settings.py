"""Checks the environment-driven production settings. Each case runs in a fresh interpreter."""
import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent

PROBE = (
    "import json, config.settings as s;"
    "print(json.dumps({'DEBUG': s.DEBUG, 'ALLOWED_HOSTS': s.ALLOWED_HOSTS,"
    " 'CORS': s.CORS_ALLOWED_ORIGINS, 'SESSION_COOKIE_SECURE': getattr(s, 'SESSION_COOKIE_SECURE', False),"
    " 'CSRF_COOKIE_SECURE': getattr(s, 'CSRF_COOKIE_SECURE', False),"
    " 'SECURE_SSL_REDIRECT': getattr(s, 'SECURE_SSL_REDIRECT', False),"
    " 'HSTS': getattr(s, 'SECURE_HSTS_SECONDS', 0), 'KEY_LEN': len(s.SECRET_KEY)}))"
)


def load(env_overrides):
    env = {k: v for k, v in os.environ.items() if not k.startswith("DJANGO_")}
    env.update(env_overrides)
    result = subprocess.run([sys.executable, "-c", PROBE], cwd=BACKEND_DIR, env=env,
                            capture_output=True, text=True)
    return result


class ProductionSettingsTests(unittest.TestCase):
    def test_production_requires_a_secret_key(self):
        result = load({"DJANGO_DEBUG": "0", "DJANGO_SECRET_KEY": ""})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("DJANGO_SECRET_KEY must be set", result.stderr)

    def test_production_defaults_are_secure(self):
        result = load({"DJANGO_DEBUG": "0", "DJANGO_SECRET_KEY": "x" * 50})
        self.assertEqual(result.returncode, 0, result.stderr)
        data = json.loads(result.stdout)
        self.assertFalse(data["DEBUG"])
        self.assertEqual(data["ALLOWED_HOSTS"], [])
        self.assertTrue(data["SESSION_COOKIE_SECURE"])
        self.assertTrue(data["CSRF_COOKIE_SECURE"])
        self.assertTrue(data["SECURE_SSL_REDIRECT"])
        self.assertEqual(data["HSTS"], 0)
        self.assertEqual(data["KEY_LEN"], 50)

    def test_production_reads_hosts_origins_and_hsts_from_environment(self):
        result = load({
            "DJANGO_DEBUG": "0",
            "DJANGO_SECRET_KEY": "x" * 50,
            "DJANGO_ALLOWED_HOSTS": "api.example.invalid, other.example.invalid",
            "DJANGO_CORS_ALLOWED_ORIGINS": "https://app.example.invalid",
            "DJANGO_SECURE_HSTS_SECONDS": "31536000",
        })
        self.assertEqual(result.returncode, 0, result.stderr)
        data = json.loads(result.stdout)
        self.assertEqual(data["ALLOWED_HOSTS"], ["api.example.invalid", "other.example.invalid"])
        self.assertEqual(data["CORS"], ["https://app.example.invalid"])
        self.assertEqual(data["HSTS"], 31536000)

    def test_development_opt_in_keeps_local_defaults(self):
        result = load({"DJANGO_DEBUG": "1"})
        self.assertEqual(result.returncode, 0, result.stderr)
        data = json.loads(result.stdout)
        self.assertTrue(data["DEBUG"])
        self.assertEqual(data["ALLOWED_HOSTS"], ["localhost", "127.0.0.1"])
        self.assertEqual(data["CORS"], ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5176"])
        self.assertGreaterEqual(data["KEY_LEN"], 40)

    def test_no_committed_insecure_secret(self):
        source = (BACKEND_DIR / "config" / "settings.py").read_text(encoding="utf-8")
        self.assertNotIn("django-insecure", source)


if __name__ == "__main__":
    unittest.main()
