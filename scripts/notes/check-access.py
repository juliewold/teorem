#!/usr/bin/env python3
"""Checks who can read and change notes on the LOCAL isolated Supabase stack.

Prints HTTP statuses and row counts only. It never prints keys, passwords or note content.
The local keys and synthetic test account passwords are read from the folder in TEOREM_TEST_DIR
(default: ~/.teorem-test), which is outside the repository. The API address is fixed to the local stack (127.0.0.1).

Writes are harmless: they write back the description that is already stored. Since 2026-12-20 no app account may write
course content, so the admin write is expected to be denied.
"""
import json
import os
import pathlib
import sys
import urllib.error
import urllib.request

TEST_DIR = pathlib.Path(os.environ.get("TEOREM_TEST_DIR", "~/.teorem-test")).expanduser()
API = "http://127.0.0.1:57321"
NOTE_SLUG = "forelesning-3-binaersok"
NOTE_QUERY = "/rest/v1/notes?select=slug,subject_id,content&subject_id=in.(tdt4120,tdt4160)"


def read_env(path):
    values = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip().strip('"').strip("'")
    return values


def request(method, path, anon_key, token=None, body=None, prefer=None):
    headers = {"apikey": anon_key, "Authorization": "Bearer " + (token or anon_key), "Content-Type": "application/json"}
    if prefer:
        headers["Prefer"] = prefer
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req) as response:
            return response.status, response.read().decode()
    except urllib.error.HTTPError as error:
        return error.code, error.read().decode()


def login(anon_key, email, password):
    body = json.dumps({"email": email, "password": password}).encode()
    req = urllib.request.Request(API + "/auth/v1/token?grant_type=password", data=body, method="POST",
                                 headers={"apikey": anon_key, "Content-Type": "application/json"})
    with urllib.request.urlopen(req) as response:
        return json.loads(response.read().decode())["access_token"]


def count(text):
    try:
        data = json.loads(text)
        return len(data) if isinstance(data, list) else data
    except ValueError:
        return "?"


def main():
    status = read_env(TEST_DIR / ".status.env")
    accounts = read_env(TEST_DIR / "test-accounts.env")
    anon = status["ANON_KEY"]
    user_email, admin_email = "test-user@example.invalid", "test-admin@example.invalid"

    code, text = request("GET", NOTE_QUERY, anon)
    print(f"anonymous  read notes:    {code}  rows {count(text)}")
    code, text = request("PATCH", f"/rest/v1/notes?slug=eq.{NOTE_SLUG}", anon, body={"description": "x"}, prefer="return=representation")
    print(f"anonymous  write notes:   {code}  rows changed {count(text)}")
    code, text = request("GET", "/rest/v1/note_subtopics?select=note_id&limit=1", anon)
    print(f"anonymous  read note_subtopics: {code}  rows {count(text)} (documented, holds links only)")

    user = login(anon, user_email, accounts["TEST_USER_PASSWORD"])
    code, text = request("GET", NOTE_QUERY, anon, token=user)
    print(f"test user  read notes:    {code}  rows {count(text)}")
    _, text = request("GET", f"/rest/v1/notes?select=description&slug=eq.{NOTE_SLUG}", anon, token=user)
    current = json.loads(text)[0]["description"]
    code, text = request("PATCH", f"/rest/v1/notes?slug=eq.{NOTE_SLUG}", anon, token=user, body={"description": current}, prefer="return=representation")
    print(f"test user  write notes:   {code}  rows changed {count(text)}")

    admin = login(anon, admin_email, accounts["TEST_ADMIN_PASSWORD"])
    code, text = request("GET", NOTE_QUERY, anon, token=admin)
    print(f"test admin read notes:    {code}  rows {count(text)}")
    code, text = request("PATCH", f"/rest/v1/notes?slug=eq.{NOTE_SLUG}", anon, token=admin, body={"description": current}, prefer="return=representation")
    print(f"test admin write notes:   {code}  rows changed {count(text)} (must be denied: course content is written only by content_publisher)")


if __name__ == "__main__":
    sys.exit(main())
