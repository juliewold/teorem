#!/usr/bin/env python3
"""Black-box check of private notes through the real API, on the LOCAL stack only.

Four callers try everything: the owner (administrator), another administrator, a student and an anonymous visitor.
Only the owner may read or change a private note, folder or image. supabase/tests/run.py builds the stack and runs this.
"""
import json
import os
import secrets
import subprocess
import sys
import urllib.error
import urllib.request

DB_URL = os.environ.get("SECURITY_TEST_DB_URL", "")
ENV = {k: v.strip('"') for k, _, v in (line.strip().partition("=") for line in open(sys.argv[1])) if v}
API, ANON, SERVICE = ENV["API_URL"], ENV["ANON_KEY"], ENV["SERVICE_ROLE_KEY"]
if not API.startswith("http://127.0.0.1:") or API.endswith(":54321") or "127.0.0.1" not in DB_URL or ":54322/" in DB_URL:
    sys.exit("refusing: only an isolated local stack")
PASSWORD, RUN = secrets.token_urlsafe(24), secrets.token_hex(3)
PNG = b"\x89PNG\r\n\x1a\nsynthetic"
RESULTS, USERS = [], []


def psql(sql):
    r = subprocess.run([os.environ.get("PSQL", "psql"), DB_URL, "-XqtA", "-v", "ON_ERROR_STOP=1", "-c", sql], capture_output=True, text=True)
    if r.returncode:
        sys.exit("sql failed: " + r.stderr.strip()[:300])
    return r.stdout.strip()


def call(method, path, token=None, body=None, raw=None, key=None, headers=None):
    data = raw if raw is not None else json.dumps(body).encode() if body is not None else None
    request = urllib.request.Request(API + path, data=data, method=method, headers={
        "apikey": key or ANON, "Authorization": f"Bearer {token or key or ANON}",
        "Content-Type": "application/json" if raw is None else "image/png", **(headers or {})})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            status, payload = response.status, response.read()
    except urllib.error.HTTPError as error:
        status, payload = error.code, error.read()
    try:
        return status, json.loads(payload or b"null")
    except ValueError:
        return status, payload


def check(label, ok, detail=""):
    RESULTS.append(bool(ok))
    print(f"{'ok  ' if ok else 'FAIL'}  {label}{'' if ok else f'  {str(detail)[:200]}'}")


def user(name, role):
    email = f"{name}-{RUN}@example.invalid"
    status, body = call("POST", "/auth/v1/admin/users", key=SERVICE, body={"email": email, "password": PASSWORD, "email_confirm": True})
    if status not in (200, 201):
        sys.exit(f"could not create {name}: {status}")
    USERS.append(body["id"])
    psql(f"INSERT INTO public.profiles (id, role) VALUES ('{body['id']}', '{role}') ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role")
    return body["id"], call("POST", "/auth/v1/token?grant_type=password", body={"email": email, "password": PASSWORD})[1]["access_token"]


ROW = {"Prefer": "return=representation"}


def insert(table, token, body):
    status, rows = call("POST", f"/rest/v1/{table}", token, body, headers=ROW)
    return status, rows[0] if isinstance(rows, list) and rows else rows


def main():
    owner_id, owner = user("owner", "admin")
    others = {"another administrator": user("other", "admin")[1], "a student": user("student", "user")[1], "an anonymous visitor": None}

    # The owner can do what the app does.
    status, subject = insert("private_note_folders", owner, {"name": "Eget fag", "color_index": 1})
    check("the owner creates a subject", status == 201 and subject["user_id"] == owner_id, subject)
    _, folder = insert("private_note_folders", owner, {"name": "Uke 1", "parent_id": subject["id"]})
    status, note = insert("private_notes", owner, {"folder_id": folder["id"], "title": "Hemmelig", "content": "<p>hemmelig tekst</p>"})
    check("the owner creates a note", status == 201 and note["revision"] == 1, note)
    note_path, folder_path = f"/rest/v1/private_notes?id=eq.{note['id']}", f"/rest/v1/private_note_folders?id=eq.{folder['id']}"
    _, rows = call("PATCH", note_path + "&revision=eq.1", owner, {"content": "<p>ny</p>"}, headers=ROW)
    check("a save raises the revision", rows and rows[0]["revision"] == 2, rows)
    _, rows = call("PATCH", note_path + "&revision=eq.1", owner, {"content": "<p>gammel fane</p>"}, headers=ROW)
    check("a save from an old revision changes nothing", rows == [], rows)
    _, rows = call("PATCH", note_path, owner, {"folder_id": subject["id"]}, headers=ROW)
    check("moving a note keeps its revision", rows and rows[0]["revision"] == 2, rows)
    image = f"{owner_id}/{RUN}.png"
    status, body = call("POST", f"/storage/v1/object/private-notes/{image}", owner, raw=PNG)
    check("the owner uploads an image", status == 200, body)
    status, body = call("POST", f"/storage/v1/object/sign/private-notes/{image}", owner, {"expiresIn": 60})
    check("the owner opens the image", status == 200 and call("GET", "/storage/v1" + body["signedURL"])[1] == PNG, body)
    status, body = call("POST", f"/storage/v1/object/private-notes/{owner_id}/x.html", owner, raw=b"<script>", headers={"Content-Type": "text/html"})
    check("only image files are accepted", status >= 400, body)

    # A subject in the app has one top folder per person.
    status, course = insert("private_note_folders", owner, {"name": "TMA4240", "subject_id": "tma4240"})
    check("the owner creates the folder of a subject", status == 201 and course["subject_id"] == "tma4240", course)
    course_path = f"/rest/v1/private_note_folders?id=eq.{course['id']}"
    status, body = insert("private_note_folders", owner, {"name": "TMA4240", "subject_id": "tma4240"})
    check("a subject cannot get two folders", status == 409, body)
    status, body = insert("private_note_folders", others["another administrator"], {"name": "TMA4240", "subject_id": "tma4240"})
    check("another administrator has an own folder for the same subject", status == 201 and body["id"] != course["id"], body)
    status, body = insert("private_note_folders", owner, {"name": "Under", "subject_id": "tdt4120", "parent_id": subject["id"]})
    check("the folder of a subject is always on top", status == 400, body)
    status, body = call("PATCH", course_path, owner, {"parent_id": subject["id"]})
    check("the folder of a subject cannot be moved", status == 400, body)
    status, body = call("PATCH", course_path, owner, {"subject_id": "tdt4120"})
    check("the subject of a folder cannot be changed", status == 403, body)

    # The owner cannot forge ownership or break the tree.
    for column, value in (("user_id", USERS[1]), ("revision", 99)):
        status, body = call("PATCH", note_path, owner, {column: value})
        check(f"the owner cannot set {column}", status == 403, body)
    status, body = call("PATCH", f"/rest/v1/private_note_folders?id=eq.{subject['id']}", owner, {"parent_id": folder["id"]})
    check("a folder cannot be placed inside itself", status == 400, body)
    status, body = call("DELETE", folder_path, owner)
    check("a folder cannot be deleted directly", status == 403, body)

    before = psql("SELECT md5(string_agg(n::text, '' ORDER BY id)) FROM public.private_notes n") + psql("SELECT md5(string_agg(f::text, '' ORDER BY id)) FROM public.private_note_folders f")
    for who, token in others.items():
        for table in ("private_notes", "private_note_folders"):
            _, rows = call("GET", f"/rest/v1/{table}?select=*", token)
            check(f"{who} reads nothing of the owner's from {table}", not isinstance(rows, list) or all(r["user_id"] != owner_id for r in rows), rows)
        _, rows = call("GET", note_path + "&select=title,content", token)
        check(f"{who} cannot open the note by its id", "hemmelig" not in json.dumps(rows).lower() and rows != [{}] and (not isinstance(rows, list) or not rows), rows)
        _, rows = call("GET", "/rest/v1/private_notes?content=ilike.*ny*", token)
        check(f"{who} finds nothing by searching", not isinstance(rows, list) or rows == [], rows)
        call("PATCH", note_path, token, {"title": "endret"})
        call("DELETE", note_path, token)
        call("PATCH", folder_path, token, {"name": "endret"})
        status, body = call("POST", "/rest/v1/rpc/delete_private_note_folder", token, {"p_folder_id": folder["id"]})
        check(f"{who} cannot delete the folder", status >= 400, body)
        status, body = insert("private_notes", token, {"folder_id": folder["id"], "title": "inn i en annens mappe"})
        check(f"{who} cannot put a note in the owner's folder", status >= 400, body)
        status, body = insert("private_notes", token, {"folder_id": course["id"], "title": "inn i en annens fag"})
        check(f"{who} cannot put a note in the owner's subject", status >= 400, body)
        for label, method, path, data in (("read", "GET", f"/storage/v1/object/authenticated/private-notes/{image}", None),
                                          ("read publicly", "GET", f"/storage/v1/object/public/private-notes/{image}", None),
                                          ("sign", "POST", f"/storage/v1/object/sign/private-notes/{image}", {"expiresIn": 60})):
            status, body = call(method, path, token, data)
            check(f"{who} cannot {label} the image", status >= 400, body)
        _, body = call("POST", "/storage/v1/object/list/private-notes", token, {"prefix": owner_id, "limit": 10})
        check(f"{who} cannot list the images", not isinstance(body, list) or body == [], body)
        status, body = call("POST", f"/storage/v1/object/private-notes/{owner_id}/{secrets.token_hex(3)}.png", token, raw=PNG)
        check(f"{who} cannot upload to the owner's folder", status >= 400, body)
        call("DELETE", f"/storage/v1/object/private-notes/{image}", token)
    for who in ("a student", "an anonymous visitor"):
        status, body = insert("private_notes", others[who], {"title": "egen"})
        check(f"{who} cannot create private notes", status >= 400, body)
        status, body = insert("private_note_folders", others[who], {"name": "TMA4240", "subject_id": "tma4240"})
        check(f"{who} cannot create the folder of a subject", status >= 400, body)
    status, body = call("POST", f"/storage/v1/object/private-notes/{USERS[2]}/a.png", others["a student"], raw=PNG)
    check("a student cannot upload to an own folder", status >= 400, body)
    after = psql("SELECT md5(string_agg(n::text, '' ORDER BY id)) FROM public.private_notes n") + psql("SELECT md5(string_agg(f::text, '' ORDER BY id)) FROM public.private_note_folders f")
    check("nobody else changed a row", before == after)
    check("the image is still there", call("GET", f"/storage/v1/object/authenticated/private-notes/{image}", owner)[1] == PNG)

    # Deleting a folder keeps its contents, one level up.
    _, inner = insert("private_note_folders", owner, {"name": "Indre", "parent_id": subject["id"]})
    call("POST", "/rest/v1/rpc/delete_private_note_folder", owner, {"p_folder_id": subject["id"]})
    _, notes = call("GET", note_path, owner)
    _, inner_row = call("GET", f"/rest/v1/private_note_folders?id=eq.{inner['id']}", owner)
    check("deleting a subject keeps its notes and folders", notes[0]["folder_id"] is None and inner_row[0]["parent_id"] is None, (notes, inner_row))
    # An administrator who loses the role loses access at once.
    psql(f"ALTER TABLE public.profiles DISABLE TRIGGER USER; UPDATE public.profiles SET role = 'user' WHERE id = '{owner_id}'; ALTER TABLE public.profiles ENABLE TRIGGER USER")
    check("without the administrator role the owner reads nothing", call("GET", "/rest/v1/private_notes", owner)[1] == [])
    psql(f"ALTER TABLE public.profiles DISABLE TRIGGER USER; UPDATE public.profiles SET role = 'admin' WHERE id = '{owner_id}'; ALTER TABLE public.profiles ENABLE TRIGGER USER")


try:
    main()
finally:
    for uid in USERS:
        listed = call("POST", "/storage/v1/object/list/private-notes", key=SERVICE, body={"prefix": uid, "limit": 100})[1]
        for file in listed if isinstance(listed, list) else []:
            call("DELETE", f"/storage/v1/object/private-notes/{uid}/{file['name']}", key=SERVICE)
        call("DELETE", f"/auth/v1/admin/users/{uid}", key=SERVICE)
print(f"{sum(RESULTS)} passed, {RESULTS.count(False)} failed")
sys.exit(0 if RESULTS and all(RESULTS) else 1)
