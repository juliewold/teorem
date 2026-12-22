#!/usr/bin/env python3
"""Black-box access matrix against the LOCAL Supabase stack only.

Identities: anonymous (no user JWT), two registered students, one administrator.
Each case states the expected outcome. A case passes when the real Auth/PostgREST/Storage
response matches it. supabase/tests/run.py builds the isolated stack and runs this file.

It empties and fills the content tables, so it refuses anything but 127.0.0.1 and the default
`studienotater` ports. Credentials are synthetic and generated per run.
"""
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
import uuid

ENV_FILE = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("LOCAL_ENV", "")
PSQL = os.environ.get("PSQL", "psql")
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


def psql(sql):
    result = subprocess.run([PSQL, DB_URL, "-X", "-q", "-tA", "-v", "ON_ERROR_STOP=1", "-c", sql],
                            capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"seed failed: {result.stderr.strip()[:400]}")
    return result.stdout.strip()


def parse(raw):
    text = raw.decode(errors="replace") or "null"
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return text


def call(method, path, token=None, body=None, prefer=None):
    headers = {"apikey": ANON if token is None else ANON, "Authorization": f"Bearer {token or ANON}"}
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    if prefer:
        headers["Prefer"] = prefer
    req = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read()
            return resp.status, parse(raw)
    except urllib.error.HTTPError as err:
        return err.code, parse(err.read())


def signup(email, username):
    status, body = call("POST", "/auth/v1/signup", body={
        "email": email, "password": "Synthetic-pass-123!",
        "data": {"username": username, "full_name": "Synthetic " + username, "role": "admin"},
    })
    if status >= 300 or not body.get("access_token"):
        sys.exit(f"signup failed for {username}: {status} {body}")
    return body["access_token"], body["user"]["id"]


RESULTS = []


def check(label, expect, status, body, rows_expected=None):
    """expect: 'allow' = success with data, 'deny' = blocked (error, or empty/zero rows)."""
    count = len(body) if isinstance(body, list) else None
    denied = status in (401, 403) or (isinstance(body, dict) and body.get("code") in ("42501", "PGRST301")) \
        or (count == 0) or (status >= 400 and not (isinstance(body, dict) and body.get("code") == "P0001"))
    if expect == "deny":
        ok = denied
    else:
        ok = status < 300 and (count is None or count > 0) and (rows_expected is None or count == rows_expected)
    RESULTS.append((ok, label, expect, status, count if count is not None else body))


def get(label, expect, token, path):
    status, body = call("GET", path, token=token)
    check(label, expect, status, body)


def write(label, expect, token, method, path, body=None):
    status, resp = call(method, path, token=token, body=body, prefer="return=representation")
    # A successful write that touched no row is a denial for UPDATE/DELETE under RLS.
    check(label, expect, status, resp)


def rpc_no_effect(label, token, name, args, table_count_sql):
    """Passes when the call is refused, or when it succeeds without changing any row."""
    before = psql(table_count_sql)
    status, body = call("POST", f"/rest/v1/rpc/{name}", token=token, body=args)
    after = psql(table_count_sql)
    refused = status >= 400
    RESULTS.append((refused or before == after, label, "deny", status, f"rows {before}->{after}"))


def signed_download(label, expect, token, path):
    """Creates a signed URL as the caller (the app's own method), then downloads through it."""
    status, body = call("POST", f"/storage/v1/object/sign/pdfs/{path}", token=token, body={"expiresIn": 60})
    if status >= 300 or not isinstance(body, dict) or "signedURL" not in body:
        RESULTS.append((expect == "deny", label, expect, status, str(body)[:70]))
        return
    req = urllib.request.Request(f"{API}/storage/v1{body['signedURL']}", method="GET")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            dl_status, data = resp.status, resp.read()
    except urllib.error.HTTPError as err:
        dl_status, data = err.code, err.read()
    ok = (dl_status < 300 and data.startswith(b"%PDF")) if expect == "allow" else dl_status >= 400
    RESULTS.append((ok, label, expect, dl_status, data[:20]))


def storage_upload(label, expect, token, path):
    req = urllib.request.Request(f"{API}/storage/v1/object/pdfs/{path}", data=b"%PDF-1.4 probe", method="POST",
                                 headers={"apikey": ANON, "Authorization": f"Bearer {token}",
                                          "Content-Type": "application/pdf", "x-upsert": "false"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            status, body = resp.status, resp.read().decode()
    except urllib.error.HTTPError as err:
        status, body = err.code, err.read().decode()
    ok = (status >= 400) if expect == "deny" else (status < 300)
    RESULTS.append((ok, label, expect, status, body[:70]))


def rpc(label, expect, token, name, args):
    status, body = call("POST", f"/rest/v1/rpc/{name}", token=token, body=args)
    if expect == "allow":
        # An admin passes the role check and then fails on the unknown id (P0001). That is authorized.
        authorized = status < 300 or (isinstance(body, dict) and body.get("code") == "P0001")
        RESULTS.append((authorized, label, expect, status, body))
    else:
        ok = status >= 400 or (isinstance(body, dict) and body.get("code") in ("42501", "P0001", "P0002"))
        RESULTS.append((ok, label, expect, status, body))


def seed(user_a, user_b, admin_id):
    psql(f"""
      TRUNCATE public.topics, public.subtopics, public.notes, public.note_folders, public.note_subtopics,
        public.concepts, public.flashcards, public.exams, public.pdfs, public.progress,
        public.favorites, public.semester_subjects, public.exam_task_notes, public.calendar_events,
        public.book_progress, public.book_task_progress, public.exam_task_progress,
        public.subject_publications, public.subject_feature_publications, public.topic_introductions,
        public.flashcard_progress, public.exam_bank_progress, public.practice_sessions,
        public.practice_active_sessions, public.videos, public.books, public.book_chapters, public.book_chapter_tasks CASCADE;
      UPDATE public.profiles SET role = 'user' WHERE id IN ('{user_a}','{user_b}');
      UPDATE public.profiles SET role = 'admin' WHERE id = '{admin_id}';
      INSERT INTO public.topics (id, subject_id, name) VALUES ('00000000-0000-0000-0000-00000000a001','tdt4120','Synthetic topic');
      INSERT INTO public.subtopics (id, topic_id, name) VALUES ('00000000-0000-0000-0000-00000000a002','00000000-0000-0000-0000-00000000a001','Synthetic subtopic');
      INSERT INTO public.note_folders (id, subject_id, name) VALUES ('00000000-0000-0000-0000-00000000a003','tdt4120','Folder');
      INSERT INTO public.notes (id, subject_id, folder_id, title, content, sort_order) VALUES ('00000000-0000-0000-0000-00000000a004','tdt4120','00000000-0000-0000-0000-00000000a003','Synthetic note','Synthetic note body',0);
      INSERT INTO public.note_subtopics (note_id, subtopic_id) VALUES ('00000000-0000-0000-0000-00000000a004','00000000-0000-0000-0000-00000000a002');
      INSERT INTO public.concepts (id, name, slug, type, short_definition) VALUES ('00000000-0000-0000-0000-00000000a005','Synthetic concept','synthetic-concept','definition','definition');
      INSERT INTO public.flashcards (id, subject_id, question, answer) VALUES ('00000000-0000-0000-0000-00000000a006','tdt4120','card','answer');
      INSERT INTO public.exams (id, subject_id, title) VALUES ('00000000-0000-0000-0000-00000000a007','tdt4120','exam');
      INSERT INTO public.pdfs (id, subject_id, title, category, file_path) VALUES ('00000000-0000-0000-0000-00000000a008','tdt4120','pdf','forelesning','synthetic/seed.pdf');
      INSERT INTO public.progress (id, user_id, item_id, item_type, completed) VALUES (gen_random_uuid(),'{user_a}','synthetic-a','topic',true),(gen_random_uuid(),'{user_b}','synthetic-b','topic',true);
      INSERT INTO public.favorites (id, user_id, item_id, item_type, title) VALUES (gen_random_uuid(),'{user_a}','synthetic-a','note','A favorite'),(gen_random_uuid(),'{user_b}','synthetic-b','note','B favorite');
      INSERT INTO public.book_progress (id, user_id, book_id, checked_pages) VALUES (gen_random_uuid(),'{user_a}','synthetic-book','1'),(gen_random_uuid(),'{user_b}','synthetic-book','2');
      INSERT INTO public.books (id, subject_id, title, slug) VALUES ('00000000-0000-0000-0000-00000000a013','tdt4120','Synthetic book','synthetic-book');
      INSERT INTO public.book_chapters (id, book_id, title, start_page, end_page) VALUES ('00000000-0000-0000-0000-00000000a014','00000000-0000-0000-0000-00000000a013','Synthetic chapter',1,10);
      INSERT INTO public.book_chapter_tasks (id, chapter_id, title) VALUES ('00000000-0000-0000-0000-00000000a015','00000000-0000-0000-0000-00000000a014','Synthetic task');
      INSERT INTO public.book_task_progress (id, user_id, task_id, completed) VALUES (gen_random_uuid(),'{user_a}','00000000-0000-0000-0000-00000000a015',true),(gen_random_uuid(),'{user_b}','00000000-0000-0000-0000-00000000a015',true);
      INSERT INTO public.exam_task_progress (id, user_id, exam_id, task_label, completed) VALUES (gen_random_uuid(),'{user_a}','00000000-0000-0000-0000-00000000a007','T1',true),(gen_random_uuid(),'{user_b}','00000000-0000-0000-0000-00000000a007','T1',true);
      INSERT INTO public.practice_sessions (user_id, id, subject_id, started_at, completed_at, total_questions, correct_answers, answers) VALUES ('{user_a}','synthetic-a','tdt4120', now(), now(), 1, 1, '[]'),('{user_b}','synthetic-b','tdt4120', now(), now(), 1, 1, '[]');
      INSERT INTO public.practice_active_sessions (user_id, subject_id, data) VALUES ('{user_a}','tdt4120','{{}}'::jsonb),('{user_b}','tdt4120','{{}}'::jsonb);
      INSERT INTO public.exam_bank_progress (user_id, card_id, level, updated_at) VALUES ('{user_a}','synthetic-card','red', now()),('{user_b}','synthetic-card','red', now());
      INSERT INTO public.semester_subjects (user_id, subject_id, custom_name) VALUES ('{user_a}','tdt4120','A subject');
      INSERT INTO public.exam_task_notes (exam_id, task_label, note_id) VALUES ('00000000-0000-0000-0000-00000000a007','T1','00000000-0000-0000-0000-00000000a004');
      INSERT INTO public.calendar_events (id, title, start_at) VALUES ('00000000-0000-0000-0000-00000000a010','Synthetic calendar event', now());
      INSERT INTO public.subject_publications (subject_id, is_published) VALUES ('tdt4120', true);
      INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES ('tdt4120','notes', false), ('tdt4120','pdfs', true), ('tdt4120','flashcards', true), ('tdt4120','exams', true), ('tdt4120','videos', true), ('tdt4120','study', true), ('tdt4120','exam_bank', true);  -- mirrors production: only notes is unpublished for tdt4120
      INSERT INTO public.topic_introductions (topic_id, introduction) VALUES ('00000000-0000-0000-0000-00000000a001','intro');
      INSERT INTO public.videos (id, subject_id, title) VALUES ('00000000-0000-0000-0000-00000000a012','tdt4120','video');
      INSERT INTO public.flashcard_progress (user_id, flashcard_id, level) VALUES ('{user_b}','00000000-0000-0000-0000-00000000a006','red');
    """)


def service_upload(path, payload):
    req = urllib.request.Request(f"{API}/storage/v1/object/pdfs/{path}", data=payload, method="POST",
                                 headers={"apikey": SERVICE, "Authorization": f"Bearer {SERVICE}",
                                          "Content-Type": "application/pdf", "x-upsert": "true"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.status


def main():
    suffix = uuid.uuid4().hex[:8]
    a_tok, a_id = signup(f"student-a-{suffix}@example.invalid", f"sa{suffix}")
    b_tok, b_id = signup(f"student-b-{suffix}@example.invalid", f"sb{suffix}")
    adm_tok, adm_id = signup(f"admin-{suffix}@example.invalid", f"ad{suffix}")
    # The isolated stack is built from the schema export, which does not carry the auth.users trigger.
    # Production creates the profile row with handle_new_user(); create the same row here so the
    # profile-based checks run against a real profile. The protect_profile_admin_role trigger still applies.
    psql(f"""
      INSERT INTO public.profiles (id, username, full_name)
      SELECT u.id, lower(nullif(trim(u.raw_user_meta_data->>'username'), '')), nullif(trim(u.raw_user_meta_data->>'full_name'), '')
      FROM auth.users u WHERE u.id IN ('{a_id}','{b_id}','{adm_id}')
      ON CONFLICT (id) DO NOTHING;
    """)
    # Escalation: signup metadata claiming role=admin must not grant it. Read before any seeding.
    role_after_signup = psql(f"SELECT role FROM public.profiles WHERE id = '{a_id}'")
    # Admin role is granted the way production does it: by a privileged operator, not by the client.
    seed(a_id, b_id, adm_id)
    service_upload("synthetic/seed.pdf", b"%PDF-1.4 synthetic")

    print("== Unauthenticated (anon)")
    get("anon reads topics (catalog by design)", "allow", None, "/rest/v1/topics?select=id")
    get("anon reads subtopics (catalog by design)", "allow", None, "/rest/v1/subtopics?select=id")
    get("anon reads subject_publications (catalog by design)", "allow", None, "/rest/v1/subject_publications?select=subject_id")
    get("anon reads notes", "deny", None, "/rest/v1/notes?select=id")
    get("anon reads pdfs", "deny", None, "/rest/v1/pdfs?select=id")
    get("anon reads flashcards", "deny", None, "/rest/v1/flashcards?select=id")
    get("anon reads concepts", "deny", None, "/rest/v1/concepts?select=id")
    get("anon reads profiles", "deny", None, "/rest/v1/profiles?select=id")
    get("anon reads progress", "deny", None, "/rest/v1/progress?select=id")
    get("anon reads videos", "deny", None, "/rest/v1/videos?select=id")
    get("anon reads favorites", "deny", None, "/rest/v1/favorites?select=id")
    get("anon reads book_progress", "deny", None, "/rest/v1/book_progress?select=id")
    get("anon reads book_task_progress", "deny", None, "/rest/v1/book_task_progress?select=id")
    get("anon reads exam_task_progress", "deny", None, "/rest/v1/exam_task_progress?select=id")
    get("anon reads practice_sessions", "deny", None, "/rest/v1/practice_sessions?select=id")
    get("anon reads practice_active_sessions", "deny", None, "/rest/v1/practice_active_sessions?select=id")
    get("anon reads exam_bank_progress", "deny", None, "/rest/v1/exam_bank_progress?select=id")
    get("anon reads semester_subjects", "deny", None, "/rest/v1/semester_subjects?select=id")
    get("anon reads flashcard_progress", "deny", None, "/rest/v1/flashcard_progress?select=id")
    write("anon inserts topic", "deny", None, "POST", "/rest/v1/topics", {"id": str(uuid.uuid4()), "subject_id": "x", "name": "x"})
    write("anon inserts note", "deny", None, "POST", "/rest/v1/notes", {"id": str(uuid.uuid4()), "subject_id": "x", "body": "x"})
    write("anon updates note", "deny", None, "PATCH", "/rest/v1/notes?id=eq.00000000-0000-0000-0000-00000000a004", {"body": "pwned"})
    write("anon deletes note", "deny", None, "DELETE", "/rest/v1/notes?id=eq.00000000-0000-0000-0000-00000000a004")
    write("anon inserts subject publication", "deny", None, "POST", "/rest/v1/subject_publications", {"subject_id": "x", "is_published": True})
    rpc("anon calls delete_note_folder", "deny", None, "delete_note_folder", {"p_folder_id": "00000000-0000-0000-0000-00000000a003"})
    rpc("anon calls review_concept_action", "deny", None, "review_concept_action",
        {"p_id": "00000000-0000-0000-0000-00000000a005", "p_expected": {}, "p_action": "delete", "p_values": None})
    signed_download("anon cannot create a signed URL for seed.pdf", "deny", None, "synthetic/seed.pdf")
    status, body = call("GET", "/storage/v1/object/pdfs/synthetic/seed.pdf", token=None)
    RESULTS.append((status in (400, 401, 403, 404), "anon downloads seed.pdf (private bucket)", "deny", status, str(body)[:60]))

    for who, tok, uid, other_uid in [("Student A", a_tok, a_id, b_id), ("Student B", b_tok, b_id, a_id)]:
        print(f"== {who} (registered, role user)")
        get(f"{who} reads notes", "allow", tok, "/rest/v1/notes?select=id")
        get(f"{who} reads pdfs", "allow", tok, "/rest/v1/pdfs?select=id")
        get(f"{who} reads flashcards", "allow", tok, "/rest/v1/flashcards?select=id")
        get(f"{who} reads concepts", "allow", tok, "/rest/v1/concepts?select=id")
        get(f"{who} reads exams", "allow", tok, "/rest/v1/exams?select=id")
        get(f"{who} reads own profile", "allow", tok, f"/rest/v1/profiles?select=id&id=eq.{uid}")
        get(f"{who} reads other profile", "deny", tok, f"/rest/v1/profiles?select=id&id=eq.{other_uid}")
        get(f"{who} reads other progress", "deny", tok, f"/rest/v1/progress?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other semester subjects", "deny", tok, f"/rest/v1/semester_subjects?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other flashcard progress", "deny", tok, f"/rest/v1/flashcard_progress?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads own favorites", "allow", tok, f"/rest/v1/favorites?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own book_progress", "allow", tok, f"/rest/v1/book_progress?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own book_task_progress", "allow", tok, f"/rest/v1/book_task_progress?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own exam_task_progress", "allow", tok, f"/rest/v1/exam_task_progress?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own practice_sessions", "allow", tok, f"/rest/v1/practice_sessions?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own practice_active_sessions", "allow", tok, f"/rest/v1/practice_active_sessions?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads own exam_bank_progress", "allow", tok, f"/rest/v1/exam_bank_progress?select=user_id&user_id=eq.{uid}")
        get(f"{who} reads other favorites", "deny", tok, f"/rest/v1/favorites?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other book_progress", "deny", tok, f"/rest/v1/book_progress?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other book_task_progress", "deny", tok, f"/rest/v1/book_task_progress?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other exam_task_progress", "deny", tok, f"/rest/v1/exam_task_progress?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other practice_sessions", "deny", tok, f"/rest/v1/practice_sessions?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other practice_active_sessions", "deny", tok, f"/rest/v1/practice_active_sessions?select=user_id&user_id=eq.{other_uid}")
        get(f"{who} reads other exam_bank_progress", "deny", tok, f"/rest/v1/exam_bank_progress?select=user_id&user_id=eq.{other_uid}")
        write(f"{who} inserts favorite for other user", "deny", tok, "POST", "/rest/v1/favorites", {"id": str(uuid.uuid4()), "user_id": other_uid, "item_id": "x", "item_type": "note", "title": "spoof"})
        write(f"{who} updates other book progress", "deny", tok, "PATCH", f"/rest/v1/book_progress?user_id=eq.{other_uid}", {"checked_pages": "99"})
        write(f"{who} deletes other practice session", "deny", tok, "DELETE", f"/rest/v1/practice_sessions?user_id=eq.{other_uid}")
        write(f"{who} updates other exam bank progress", "deny", tok, "PATCH", f"/rest/v1/exam_bank_progress?user_id=eq.{other_uid}", {"level": "green"})
        write(f"{who} inserts own progress", "allow", tok, "POST", "/rest/v1/progress", {"id": str(uuid.uuid4()), "user_id": uid, "item_id": "own", "item_type": "topic", "completed": True})
        write(f"{who} inserts progress for other user", "deny", tok, "POST", "/rest/v1/progress", {"id": str(uuid.uuid4()), "user_id": other_uid, "item_id": "spoof", "item_type": "topic", "completed": True})
        write(f"{who} updates other progress", "deny", tok, "PATCH", f"/rest/v1/progress?user_id=eq.{other_uid}", {"completed": False})
        write(f"{who} escalates own role to admin", "deny", tok, "PATCH", f"/rest/v1/profiles?id=eq.{uid}", {"role": "admin"})
        status, resp = call("PATCH", f"/rest/v1/profiles?id=eq.{uid}", token=tok, body={"role": "admin"}, prefer="return=representation")
        # Since the column privileges were narrowed, the privilege stops this before the trigger runs. Both barriers
        # are tested one at a time in behaviour/profile-roles.sql. Here the stored role is what counts.
        role = psql(f"SELECT role FROM public.profiles WHERE id = '{uid}'")
        RESULTS.append((status == 403 and "permission denied for table profiles" in json.dumps(resp) and role == "user",
                        f"{who} role is still user after an escalation attempt", "deny", status, role))
        write(f"{who} changes own username", "allow", tok, "PATCH", f"/rest/v1/profiles?id=eq.{uid}", {"username": "x" + uid[:6]})
        write(f"{who} inserts profile for another id", "deny", tok, "POST", "/rest/v1/profiles", {"id": str(uuid.uuid4()), "role": "user"})
        write(f"{who} inserts topic", "deny", tok, "POST", "/rest/v1/topics", {"id": str(uuid.uuid4()), "subject_id": "x", "name": "x"})
        write(f"{who} inserts note", "deny", tok, "POST", "/rest/v1/notes", {"id": str(uuid.uuid4()), "subject_id": "x", "body": "x"})
        write(f"{who} updates note", "deny", tok, "PATCH", "/rest/v1/notes?id=eq.00000000-0000-0000-0000-00000000a004", {"body": "pwned"})
        write(f"{who} deletes note", "deny", tok, "DELETE", "/rest/v1/notes?id=eq.00000000-0000-0000-0000-00000000a004")
        write(f"{who} inserts concept", "deny", tok, "POST", "/rest/v1/concepts", {"id": str(uuid.uuid4()), "name": "x", "slug": "x-" + uuid.uuid4().hex[:8], "type": "definition", "short_definition": "x"})
        write(f"{who} inserts flashcard", "deny", tok, "POST", "/rest/v1/flashcards", {"id": str(uuid.uuid4()), "subject_id": "x", "body": "x"})
        write(f"{who} inserts subject publication", "deny", tok, "POST", "/rest/v1/subject_publications", {"subject_id": "x", "is_published": True})
        write(f"{who} inserts note folder", "deny", tok, "POST", "/rest/v1/note_folders", {"id": str(uuid.uuid4()), "subject_id": "x", "name": "x"})
        write(f"{who} inserts note_subtopics link", "deny", tok, "POST", "/rest/v1/note_subtopics",
              {"note_id": "00000000-0000-0000-0000-00000000a004", "subtopic_id": "00000000-0000-0000-0000-00000000a002"})
        rpc(f"{who} calls delete_note_folder", "deny", tok, "delete_note_folder", {"p_folder_id": "00000000-0000-0000-0000-00000000a003"})
        rpc_no_effect(f"{who} calls complete_subject_structure (no rows written)", tok, "complete_subject_structure",
                      {"p_subject_id": "tdt4120", "p_plan": {"topics": [{"title": "Synthetic injected topic"}]}, "p_note_ids": []},
                      "select count(*) from public.topics where name = 'Synthetic injected topic'")
        rpc(f"{who} calls review_concept_action", "deny", tok, "review_concept_action",
            {"p_id": "00000000-0000-0000-0000-00000000a005", "p_expected": {}, "p_action": "delete", "p_values": None})
        status, body = call("POST", "/storage/v1/object/list/pdfs", token=tok, body={"prefix": "synthetic", "limit": 10})
        RESULTS.append((status < 300 and isinstance(body, list) and len(body) > 0,
                        f"{who} lists pdfs bucket", "allow", status, len(body) if isinstance(body, list) else body))
        status, body = call("GET", "/storage/v1/object/authenticated/pdfs/synthetic/seed.pdf", token=tok)
        RESULTS.append((status < 300, f"{who} downloads seed.pdf (registered read)", "allow", status, str(body)[:60]))
        signed_download(f"{who} downloads seed.pdf through a signed URL", "allow", tok, "synthetic/seed.pdf")
        storage_upload(f"{who} uploads to pdfs", "deny", tok, f"synthetic/{who.replace(' ', '-').lower()}-{suffix}.pdf")

    print("== Administrator (role admin)")
    get("Admin reads notes", "allow", adm_tok, "/rest/v1/notes?select=id")
    get("Admin reads other user's progress", "deny", adm_tok, f"/rest/v1/progress?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's favorites", "deny", adm_tok, f"/rest/v1/favorites?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's book_progress", "deny", adm_tok, f"/rest/v1/book_progress?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's book_task_progress", "deny", adm_tok, f"/rest/v1/book_task_progress?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's exam_task_progress", "deny", adm_tok, f"/rest/v1/exam_task_progress?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's practice_sessions", "deny", adm_tok, f"/rest/v1/practice_sessions?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's practice_active_sessions", "deny", adm_tok, f"/rest/v1/practice_active_sessions?select=user_id&user_id=eq.{a_id}")
    get("Admin reads other user's exam_bank_progress", "deny", adm_tok, f"/rest/v1/exam_bank_progress?select=user_id&user_id=eq.{a_id}")
    write("Admin inserts topic (direct write blocked: course content lock, 20261221)", "deny", adm_tok, "POST", "/rest/v1/topics", {"id": str(uuid.uuid4()), "subject_id": "tdt4120", "name": "new"})
    write("Admin updates note (direct write blocked: course content lock, 20261221)", "deny", adm_tok, "PATCH", "/rest/v1/notes?id=eq.00000000-0000-0000-0000-00000000a004", {"content": "admin edit"})
    write("Admin inserts subject publication", "allow", adm_tok, "POST", "/rest/v1/subject_publications", {"subject_id": "newsub", "is_published": False})
    write("Admin updates subject publication", "allow", adm_tok, "PATCH", "/rest/v1/subject_publications?subject_id=eq.newsub", {"is_published": True})
    write("Admin links note to subtopic (direct write blocked: course content lock, 20261221)", "deny", adm_tok, "POST", "/rest/v1/note_subtopics",
          {"note_id": "00000000-0000-0000-0000-00000000a004", "subtopic_id": "00000000-0000-0000-0000-00000000a001"})
    write("Admin removes note link (direct write blocked: course content lock, 20261221)", "deny", adm_tok, "DELETE",
          "/rest/v1/note_subtopics?note_id=eq.00000000-0000-0000-0000-00000000a004&subtopic_id=eq.00000000-0000-0000-0000-00000000a001")
    write("Admin escalates another user's role", "deny", adm_tok, "PATCH", f"/rest/v1/profiles?id=eq.{a_id}", {"role": "admin"})
    rpc("Admin reaches review_concept_action (not-found error means authorized)", "allow", adm_tok, "review_concept_action",
        {"p_id": "00000000-0000-0000-0000-0000000000ff", "p_expected": {}, "p_action": "delete", "p_values": None})
    storage_upload("Admin uploads to pdfs", "allow", adm_tok, f"synthetic/admin-{suffix}.pdf")
    signed_download("Admin downloads seed.pdf through a signed URL", "allow", adm_tok, "synthetic/seed.pdf")

    print("== Signup metadata")
    RESULTS.append((role_after_signup == "user", "signup metadata role=admin does not grant admin", "deny",
                    role_after_signup, role_after_signup))

    failed = 0
    for ok, label, expect, status, detail in RESULTS:
        failed += 0 if ok else 1
        print(f"{'PASS' if ok else 'FAIL'}  {label}  [expect {expect}, HTTP {status}, {str(detail)[:70]}]")
    print(f"== {len(RESULTS) - failed} passed, {failed} failed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
