#!/usr/bin/env python3
"""Black-box check of study file access (pdfs and note-images buckets) on the LOCAL stack only.

Identities: anonymous (no user JWT), a registered student, an administrator.
Each case states the expected outcome. A case passes when the real Storage response matches it.

Run against an isolated local Supabase stack that has the repository migrations applied up to
20261229_study_object_read_access.sql:

    supabase status -o env > /path/to/local.env           # from the isolated stack's directory
    SECURITY_TEST_DB_URL=postgresql://postgres:postgres@127.0.0.1:<db-port>/postgres \
      python3 tests/security/study_storage_access.py /path/to/local.env

The script refuses non-127.0.0.1 API URLs and the default `studienotater` stack port (54321).
It creates synthetic accounts (example.invalid) and synthetic rows and objects, and removes them
again at the end. Nothing is written to production.
"""
import json
import os
import secrets
import subprocess
import sys
import urllib.error
import urllib.request
import uuid

ENV_FILE = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("LOCAL_ENV", "")
PSQL = os.environ.get("PSQL", "/opt/homebrew/bin/psql")
DB_URL = os.environ.get("SECURITY_TEST_DB_URL", "")


def load_env(path):
    env = {}
    with open(path) as fh:
        for line in fh:
            if "=" in line:
                key, _, value = line.strip().partition("=")
                env[key] = value.strip('"')
    return env


ENV = load_env(ENV_FILE)
API = ENV["API_URL"]
if not API.startswith("http://127.0.0.1:") or API.endswith(":54321"):
    sys.exit("refusing: API_URL must be an isolated local stack (127.0.0.1, not the default port 54321)")
if not DB_URL.startswith("postgresql://") or "127.0.0.1" not in DB_URL or ":54322/" in DB_URL:
    sys.exit("refusing: set SECURITY_TEST_DB_URL to the isolated local database (127.0.0.1, not 54322)")
ANON = ENV["ANON_KEY"]
SERVICE = ENV["SERVICE_ROLE_KEY"]

RUN = secrets.token_hex(3)
OPEN, SHUT, FEAT = "sec0open", "sec0shut", "sec0feat"   # subject ids (synthetic, lowercase)
NOSUB = "sec0none"                                       # subject without a publication row
STUDENT_EMAIL = f"student-{RUN}@example.invalid"
ADMIN_EMAIL = f"admin-{RUN}@example.invalid"
PASSWORD = secrets.token_urlsafe(24)
RESULTS = []
CREATED = {"users": [], "objects": [], "rows": False}


def psql(sql):
    result = subprocess.run([PSQL, DB_URL, "-X", "-q", "-tA", "-v", "ON_ERROR_STOP=1", "-c", sql],
                            capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"sql failed: {result.stderr.strip()[:400]}")
    return result.stdout.strip()


def call(method, path, token=None, body=None, raw=None, headers=None, key=None):
    data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    req = urllib.request.Request(f"{API}{path}", data=data, method=method)
    req.add_header("apikey", key or ANON)
    req.add_header("Authorization", f"Bearer {token or key or ANON}")
    if body is not None and raw is None:
        req.add_header("Content-Type", "application/json")
    for name, value in (headers or {}).items():
        req.add_header(name, value)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            payload = resp.read()
            status = resp.status
    except urllib.error.HTTPError as err:
        payload, status = err.read(), err.code
    try:
        return status, json.loads(payload or b"null")
    except json.JSONDecodeError:
        return status, payload


def sign_in(email):
    status, body = call("POST", "/auth/v1/token?grant_type=password", body={"email": email, "password": PASSWORD})
    if status != 200:
        sys.exit(f"sign-in failed for {email}: {status}")
    return body["access_token"]


def create_user(email, role):
    status, body = call("POST", "/auth/v1/admin/users", key=SERVICE,
                        body={"email": email, "password": PASSWORD, "email_confirm": True})
    if status not in (200, 201):
        sys.exit(f"could not create {email}: {status} {str(body)[:120]}")
    uid = body["id"]
    CREATED["users"].append(uid)
    psql(f"INSERT INTO public.profiles (id, role) VALUES ('{uid}', '{role}') "
         f"ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role")
    return uid


def upload(bucket, path, data=b"%PDF-1.4 synthetic"):
    status, _ = call("POST", f"/storage/v1/object/{bucket}/{path}", key=SERVICE, raw=data,
                     headers={"Content-Type": "application/octet-stream", "x-upsert": "true"})
    if status >= 300:
        sys.exit(f"seed upload failed for {bucket}/{path}: {status}")
    CREATED["objects"].append((bucket, path))


def seed():
    psql(f"""
      INSERT INTO public.subject_publications (subject_id, is_published) VALUES
        ('{OPEN}', true), ('{SHUT}', false), ('{FEAT}', true)
      ON CONFLICT (subject_id) DO UPDATE SET is_published = EXCLUDED.is_published;
      INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES
        ('{OPEN}','pdfs',true), ('{OPEN}','exams',true), ('{OPEN}','flashcards',true), ('{OPEN}','notes',true),
        ('{SHUT}','pdfs',true), ('{SHUT}','exams',true), ('{SHUT}','flashcards',true), ('{SHUT}','notes',true),
        ('{FEAT}','pdfs',false), ('{FEAT}','exams',true), ('{FEAT}','flashcards',false), ('{FEAT}','notes',false)
      ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = EXCLUDED.is_published;
    """)
    psql(f"""
      INSERT INTO public.pdfs (id, subject_id, title, category, file_path) VALUES
        ('5ec00000-0000-4000-8000-000000000001','{OPEN}','Open lecture','forelesning','{OPEN}/forelesning/open.pdf'),
        ('5ec00000-0000-4000-8000-000000000002','{SHUT}','Shut lecture','forelesning','{SHUT}/forelesning/shut.pdf'),
        ('5ec00000-0000-4000-8000-000000000003','{FEAT}','Feature-off lecture','forelesning','{FEAT}/forelesning/feat.pdf'),
        ('5ec00000-0000-4000-8000-000000000004','{NOSUB}','No publication row','forelesning','{NOSUB}/forelesning/none.pdf');
      INSERT INTO public.exams (id, subject_id, title, semester, year, exam_file_path, solution_file_path, my_solution_file_path) VALUES
        ('5ec00000-0000-4000-8000-000000000011','{OPEN}','Open exam','Vår',2025,'{OPEN}/eksamener/open.pdf',NULL,NULL),
        ('5ec00000-0000-4000-8000-000000000012','{SHUT}','Shut exam','Vår',2025,'{SHUT}/eksamener/shut.pdf',NULL,'{SHUT}/eksamener/shut-mine.pdf'),
        ('5ec00000-0000-4000-8000-000000000013','{FEAT}','Feature exam','Vår',2025,'{FEAT}/eksamener/ok.pdf',NULL,NULL);
      INSERT INTO public.flashcards (id, subject_id, slug, question, answer, question_image_path, answer_image_path) VALUES
        ('5ec00000-0000-4000-8000-000000000021','{OPEN}','sec-open-card','Spørsmål','Svar','imgs/{OPEN}-q.png',NULL),
        ('5ec00000-0000-4000-8000-000000000022','{SHUT}','sec-shut-card','Spørsmål','Svar',NULL,'imgs/{SHUT}-a.png'),
        ('5ec00000-0000-4000-8000-000000000023','{FEAT}','sec-feat-card','Spørsmål','Svar','imgs/{FEAT}-q.png',NULL);
      INSERT INTO public.notes (id, subject_id, slug, title, content, sort_order) VALUES
        ('5ec00000-0000-4000-8000-000000000031','{OPEN}','sec-open-note','Åpen',
          '<p><img src="supabase-storage://note-images/notes/{OPEN}-n.png"></p>'
          '<p><img src="https://x.supabase.co/storage/v1/object/public/note-images/notes/{OPEN}-legacy.png"></p>',1),
        ('5ec00000-0000-4000-8000-000000000032','{SHUT}','sec-shut-note','Stengt',
          '<p><img src="supabase-storage://note-images/notes/{SHUT}-n.png"></p>',1),
        ('5ec00000-0000-4000-8000-000000000033','{FEAT}','sec-feat-note','Notat-funksjon av',
          '<p><img src="supabase-storage://note-images/notes/{FEAT}-n.png"></p>',1);
      -- Images referenced only from content_json (the editor's JSON copy of the note).
      INSERT INTO public.notes (id, subject_id, slug, title, content, content_json, sort_order) VALUES
        ('5ec00000-0000-4000-8000-000000000035','{OPEN}','sec-open-json','Åpen JSON','',
          '{{"type":"doc","content":[{{"type":"image","attrs":{{"src":"supabase-storage://note-images/notes/{OPEN}-json.png"}}}}]}}'::jsonb,2),
        ('5ec00000-0000-4000-8000-000000000036','{SHUT}','sec-shut-json','Stengt JSON','',
          '{{"type":"doc","content":[{{"type":"image","attrs":{{"src":"supabase-storage://note-images/notes/{SHUT}-json.png"}}}}]}}'::jsonb,2);
    """)
    CREATED["rows"] = True
    for bucket, path in [
        ("pdfs", f"{OPEN}/forelesning/open.pdf"), ("pdfs", f"{SHUT}/forelesning/shut.pdf"),
        ("pdfs", f"{FEAT}/forelesning/feat.pdf"), ("pdfs", f"{NOSUB}/forelesning/none.pdf"),
        ("pdfs", f"{OPEN}/eksamener/open.pdf"), ("pdfs", f"{SHUT}/eksamener/shut.pdf"),
        ("pdfs", f"{SHUT}/eksamener/shut-mine.pdf"), ("pdfs", f"{FEAT}/eksamener/ok.pdf"),
        ("pdfs", f"orphan-{RUN}/none.pdf"),
        ("note-images", f"imgs/{OPEN}-q.png"), ("note-images", f"imgs/{SHUT}-a.png"),
        ("note-images", f"imgs/{FEAT}-q.png"), ("note-images", f"notes/{OPEN}-n.png"),
        ("note-images", f"notes/{OPEN}-legacy.png"), ("note-images", f"notes/{SHUT}-n.png"),
        ("note-images", f"notes/{FEAT}-n.png"), ("note-images", f"notes/{OPEN}-json.png"),
        ("note-images", f"notes/{SHUT}-json.png"), ("note-images", f"orphan-{RUN}/none.png"),
    ]:
        upload(bucket, path, b"\x89PNG synthetic" if bucket == "note-images" else b"%PDF-1.4 synthetic")


def cleanup():
    for uid in CREATED["users"]:
        call("DELETE", f"/auth/v1/admin/users/{uid}", key=SERVICE)
    if CREATED["rows"]:
        psql(f"""
          DELETE FROM public.notes WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.flashcards WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.exams WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.pdfs WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}','{NOSUB}');
          DELETE FROM public.subject_feature_publications WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.subject_publications WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
        """)
    for bucket, path in CREATED["objects"]:
        call("DELETE", f"/storage/v1/object/{bucket}/{path}", key=SERVICE)


def check(label, ok, detail=""):
    RESULTS.append((ok, label, detail))


def signed_read(label, expect, token, bucket, path):
    status, body = call("POST", f"/storage/v1/object/sign/{bucket}/{path}", token=token,
                        body={"expiresIn": 60})
    if expect == "allow":
        if status != 200 or not isinstance(body, dict) or "signedURL" not in body:
            check(label, False, f"sign {status}")
            return
        req = urllib.request.Request(f"{API}/storage/v1{body['signedURL']}", method="GET")
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                check(label, resp.status == 200, f"sign 200, download {resp.status}")
        except urllib.error.HTTPError as err:
            check(label, False, f"download {err.code}")
    else:
        check(label, status >= 400 or not (isinstance(body, dict) and body.get("signedURL")), f"sign {status}")


def main():
    if not DB_URL:
        sys.exit("set SECURITY_TEST_DB_URL")
    try:
        student_id = create_user(STUDENT_EMAIL, "user")
        admin_id = create_user(ADMIN_EMAIL, "admin")
        seed()
        student = sign_in(STUDENT_EMAIL)
        admin = sign_in(ADMIN_EMAIL)

        cases = [
            # (bucket, path, student expectation, admin expectation)
            ("pdfs", f"{OPEN}/forelesning/open.pdf", "allow", "allow"),
            ("pdfs", f"{SHUT}/forelesning/shut.pdf", "deny", "allow"),
            ("pdfs", f"{FEAT}/forelesning/feat.pdf", "deny", "allow"),
            ("pdfs", f"{NOSUB}/forelesning/none.pdf", "deny", "allow"),
            ("pdfs", f"{OPEN}/eksamener/open.pdf", "allow", "allow"),
            ("pdfs", f"{SHUT}/eksamener/shut.pdf", "deny", "allow"),
            ("pdfs", f"{SHUT}/eksamener/shut-mine.pdf", "deny", "allow"),
            ("pdfs", f"{FEAT}/eksamener/ok.pdf", "allow", "allow"),
            ("pdfs", f"orphan-{RUN}/none.pdf", "deny", "allow"),
            ("note-images", f"imgs/{OPEN}-q.png", "allow", "allow"),
            ("note-images", f"imgs/{SHUT}-a.png", "deny", "allow"),
            ("note-images", f"imgs/{FEAT}-q.png", "deny", "allow"),
            ("note-images", f"notes/{OPEN}-n.png", "allow", "allow"),
            ("note-images", f"notes/{OPEN}-legacy.png", "allow", "allow"),
            ("note-images", f"notes/{SHUT}-n.png", "deny", "allow"),
            ("note-images", f"notes/{FEAT}-n.png", "allow", "allow"),
            ("note-images", f"notes/{OPEN}-json.png", "allow", "allow"),
            ("note-images", f"notes/{SHUT}-json.png", "deny", "allow"),
            ("note-images", f"orphan-{RUN}/none.png", "deny", "allow"),
        ]
        for bucket, path, s_exp, a_exp in cases:
            signed_read(f"student {s_exp}: {bucket}/{path}", s_exp, student, bucket, path)
            signed_read(f"admin {a_exp}: {bucket}/{path}", a_exp, admin, bucket, path)
            signed_read(f"anon deny: {bucket}/{path}", "deny", None, bucket, path)

        # Listing shows only what the caller may read.
        st, body = call("POST", "/storage/v1/object/list/pdfs", token=student,
                        body={"prefix": SHUT, "limit": 100})
        check("student list of unpublished subject is empty", st == 200 and body == [], f"{st} {str(body)[:80]}")
        st, body = call("POST", "/storage/v1/object/list/pdfs", token=admin,
                        body={"prefix": SHUT, "limit": 100})
        check("admin list of unpublished subject is not empty", st == 200 and isinstance(body, list) and len(body) > 0,
              f"{st}")

        # Writes stay admin-only.
        st, _ = call("POST", f"/storage/v1/object/pdfs/{OPEN}/forelesning/student-{RUN}.pdf", token=student,
                     raw=b"%PDF-1.4 probe", headers={"Content-Type": "application/pdf", "x-upsert": "false"})
        check("student upload to pdfs denied", st >= 400, f"{st}")
        st, _ = call("DELETE", f"/storage/v1/object/pdfs/{OPEN}/forelesning/open.pdf", token=student)
        still = call("POST", f"/storage/v1/object/sign/pdfs/{OPEN}/forelesning/open.pdf", token=student,
                     body={"expiresIn": 60})[0]
        check("student delete of published PDF denied", still == 200, f"delete {st}, sign after {still}")

        # Regression: the direct authenticated download endpoint still works for allowed files.
        st, _ = call("GET", f"/storage/v1/object/authenticated/pdfs/{OPEN}/forelesning/open.pdf", token=student)
        check("student direct download of published PDF", st == 200, f"{st}")
        st, _ = call("GET", f"/storage/v1/object/authenticated/pdfs/{SHUT}/forelesning/shut.pdf", token=student)
        check("student direct download of unpublished PDF denied", st >= 400, f"{st}")
    finally:
        cleanup()

    failed = [r for r in RESULTS if not r[0]]
    for ok, label, detail in RESULTS:
        print(f"{'PASS' if ok else 'FAIL'}  {label}  {detail}")
    print(f"\n{len(RESULTS) - len(failed)}/{len(RESULTS)} passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
