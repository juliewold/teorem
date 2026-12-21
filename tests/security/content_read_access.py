#!/usr/bin/env python3
"""Black-box check of course content reads (tables and exam RPCs) on the LOCAL stack only.

Identities: anonymous, a registered student, an administrator. Subjects are synthetic:
  OPEN: published, every feature published.
  SHUT: unpublished subject (features do not matter).
  FEAT: published subject; only notes is unpublished as a feature (notes follow the subject),
        pdfs, flashcards and videos are unpublished, exams and study are published.

Run against an isolated local Supabase stack with the repository migrations applied up to
20261231_study_content_read_access.sql:

    SECURITY_TEST_DB_URL=postgresql://postgres:postgres@127.0.0.1:<db-port>/postgres \
      python3 tests/security/content_read_access.py /path/to/local.env

It refuses non-127.0.0.1 API URLs, the default `studienotater` ports (54321/54322), and creates and
removes its own synthetic accounts and rows. Nothing is written to production.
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
GATE_MESSAGE = "Eksamen er ikke tilgjengelig"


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
OPEN, SHUT, FEAT = "sec0open", "sec0shut", "sec0feat"
STUDENT_EMAIL = f"content-student-{RUN}@example.invalid"
ADMIN_EMAIL = f"content-admin-{RUN}@example.invalid"
PASSWORD = secrets.token_urlsafe(24)
RESULTS = []
CREATED = {"users": [], "rows": False}
NS = uuid.UUID("5ec0c0de-0000-4000-8000-000000000000")


def uid_for(name):
    return str(uuid.uuid5(NS, f"{RUN}-{name}"))


IDS = {k: uid_for(k) for k in [
    "note-open", "note-shut", "note-feat", "folder-open", "folder-shut", "folder-feat",
    "card-open", "card-shut", "card-feat", "exam-open", "exam-shut", "exam-feat",
    "pdf-open", "pdf-shut", "pdf-feat", "video-open", "video-shut", "video-feat",
    "book-open", "book-shut", "book-feat", "topic-open", "topic-shut", "topic-feat",
    "upcoming-open", "upcoming-shut", "upcoming-feat", "suggest-open", "suggest-shut", "suggest-feat",
    "etn-open", "etn-shut", "etn-feat",
]}
BANK_REF = {OPEN: f"bank:sec-{RUN}-open", SHUT: f"bank:sec-{RUN}-shut", FEAT: f"bank:sec-{RUN}-feat"}


def psql(sql):
    result = subprocess.run([PSQL, DB_URL, "-X", "-q", "-tA", "-v", "ON_ERROR_STOP=1", "-c", sql],
                            capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"sql failed: {result.stderr.strip()[:400]}")
    return result.stdout.strip()


def call(method, path, token=None, body=None, key=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(f"{API}{path}", data=data, method=method)
    req.add_header("apikey", key or ANON)
    req.add_header("Authorization", f"Bearer {token or key or ANON}")
    if body is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            payload, status = resp.read(), resp.status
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


def seed_publications(open_features=True):
    psql(f"""
      INSERT INTO public.subject_publications (subject_id, is_published) VALUES
        ('{OPEN}', true), ('{SHUT}', false), ('{FEAT}', true)
      ON CONFLICT (subject_id) DO UPDATE SET is_published = EXCLUDED.is_published;
      INSERT INTO public.subject_feature_publications (subject_id, feature_id, is_published) VALUES
        ('{OPEN}','notes',true), ('{OPEN}','pdfs',true), ('{OPEN}','flashcards',true), ('{OPEN}','exams',true),
        ('{OPEN}','videos',true), ('{OPEN}','study',true),
        ('{SHUT}','notes',true), ('{SHUT}','pdfs',true), ('{SHUT}','flashcards',true), ('{SHUT}','exams',true),
        ('{SHUT}','videos',true), ('{SHUT}','study',true),
        ('{FEAT}','notes',false), ('{FEAT}','pdfs',false), ('{FEAT}','flashcards',false), ('{FEAT}','exams',true),
        ('{FEAT}','videos',false), ('{FEAT}','study',true),
        ('{OPEN}','exam_bank',true), ('{SHUT}','exam_bank',true), ('{FEAT}','exam_bank',true)
      ON CONFLICT (subject_id, feature_id) DO UPDATE SET is_published = EXCLUDED.is_published;
    """)


BANK_CARDS = {
    "open": f"sec-{RUN}-card-open",
    "shut": f"sec-{RUN}-card-shut",
    "none": f"sec-{RUN}-card-none",
}


def seed_bank_cards():
    values = []
    for tag, card in BANK_CARDS.items():
        values.append(f"('{card}', ARRAY[0]::smallint[], 2)")
    psql("INSERT INTO public.exam_bank_keys (card_id, correct_choices, option_count) VALUES " + ", ".join(values))
    psql("INSERT INTO public.exam_bank_solutions (card_id, solution) VALUES " + ", ".join(
        f"('{card}', '{{\"text\": \"Synthetic solution\"}}')" for card in BANK_CARDS.values()))
    psql(f"INSERT INTO public.exam_bank_card_subjects (card_id, subject_id) VALUES "
         f"('{BANK_CARDS['open']}', '{OPEN}'), ('{BANK_CARDS['shut']}', '{SHUT}')")


def seed_rows():
    rows = []
    for s, tag in [(OPEN, "open"), (SHUT, "shut"), (FEAT, "feat")]:
        rows.append(f"""
      INSERT INTO public.note_folders (id, subject_id, name) VALUES ('{IDS['folder-'+tag]}', '{s}', 'Synthetic folder');
      INSERT INTO public.notes (id, subject_id, slug, title, content, sort_order, folder_id)
        VALUES ('{IDS['note-'+tag]}', '{s}', 'sec-{RUN}-{tag}', 'Synthetic note', 'Synthetic body', 0, '{IDS['folder-'+tag]}');
      INSERT INTO public.flashcards (id, subject_id, slug, question, answer)
        VALUES ('{IDS['card-'+tag]}', '{s}', 'sec-{RUN}-card-{tag}', 'Q', 'A');
      INSERT INTO public.exams (id, subject_id, title, duration_minutes, relevant_tasks) VALUES ('{IDS['exam-'+tag]}', '{s}', 'Synthetic exam', 60, ARRAY['1a','1b']);
      INSERT INTO public.exam_task_notes (exam_id, task_label, note_id) VALUES ('{IDS['exam-'+tag]}', 'T1', '{IDS['note-'+tag]}');
      INSERT INTO public.exam_sets (ref, subject_id, title, duration_minutes) VALUES ('{BANK_REF[s]}', '{s}', 'Synthetic set', 60);
      INSERT INTO public.pdfs (id, subject_id, title, category) VALUES ('{IDS['pdf-'+tag]}', '{s}', 'Synthetic pdf', 'forelesning');
      INSERT INTO public.videos (id, subject_id, title) VALUES ('{IDS['video-'+tag]}', '{s}', 'Synthetic video');
      INSERT INTO public.books (id, subject_id, title, slug) VALUES ('{IDS['book-'+tag]}', '{s}', 'Synthetic book', 'sec-{RUN}-book-{tag}');
      INSERT INTO public.study_topics (id, subject_id, slug, title) VALUES ('{IDS['topic-'+tag]}', '{s}', 'sec-{RUN}-topic-{tag}', 'Synthetic plan');
      INSERT INTO public.upcoming_exams (id, subject_id, exam_date) VALUES ('{IDS['upcoming-'+tag]}', '{s}', '2027-01-10');
      INSERT INTO public.concept_suggestions (id, note_id, name, status, type, short_definition, explanation)
        VALUES ('{IDS['suggest-'+tag]}', '{IDS['note-'+tag]}', 'Synthetic suggestion', 'pending', 'definition', 'x', 'x');
        """)
    psql("".join(rows))
    CREATED["rows"] = True


def cleanup():
    for uid in CREATED["users"]:
        call("DELETE", f"/auth/v1/admin/users/{uid}", key=SERVICE)
    if CREATED["rows"]:
        psql(f"""
          DELETE FROM public.exam_bank_card_subjects WHERE card_id LIKE 'sec-{RUN}-card-%';
          DELETE FROM public.exam_bank_solutions WHERE card_id LIKE 'sec-{RUN}-card-%';
          DELETE FROM public.exam_bank_keys WHERE card_id LIKE 'sec-{RUN}-card-%';
        """)
        psql(f"""
          DELETE FROM public.exam_attempts WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.concept_suggestions WHERE note_id IN (SELECT id FROM public.notes WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}'));
          DELETE FROM public.exam_task_notes WHERE exam_id IN (SELECT id FROM public.exams WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}'));
          DELETE FROM public.study_topics WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.upcoming_exams WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.books WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.videos WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.pdfs WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.exam_sets WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.exams WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.flashcards WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.notes WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.note_folders WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.subject_feature_publications WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
          DELETE FROM public.subject_publications WHERE subject_id IN ('{OPEN}','{SHUT}','{FEAT}');
        """)


def rows_visible(token, table, row_id, id_column="id"):
    """Number of rows the caller sees for one seeded row (0 means denied or filtered out)."""
    status, body = call("GET", f"/rest/v1/{table}?select={id_column}&{id_column}=eq.{row_id}", token=token)
    if status >= 300 or not isinstance(body, list):
        return 0
    return len(body)


def check(label, expect, visible):
    ok = (visible > 0) if expect == "allow" else (visible == 0)
    RESULTS.append((ok, label, expect, visible))


TABLES = [
    # (table, id column, row key, seeded subject key ('open'/'shut'/'feat'), expected for student per subject)
    ("notes", "id", "note"),
    ("note_folders", "id", "folder"),
    ("flashcards", "id", "card"),
    ("exams", "id", "exam"),
    ("exam_task_notes", "exam_id", "exam"),
    ("exam_sets", "ref", "bank"),
    ("pdfs", "id", "pdf"),
    ("videos", "id", "video"),
    ("books", "id", "book"),
    ("study_topics", "id", "topic"),
    ("upcoming_exams", "id", "upcoming"),
    ("concept_suggestions", "id", "suggest"),
]

# Student expectations: OPEN allows all; SHUT denies all; FEAT allows notes-family (subject level), exams, study;
# denies pdfs, flashcards and videos (feature unpublished).
STUDENT_EXPECT = {
    "open": {t[2]: "allow" for t in TABLES},
    "shut": {t[2]: "deny" for t in TABLES},
    "feat": {"note": "allow", "folder": "allow", "card": "deny", "exam": "allow", "pdf": "deny", "video": "deny",
             "book": "allow", "topic": "allow", "upcoming": "allow", "suggest": "allow", "bank": "allow"},
}


def key_for(table_key, subject):
    return f"{table_key}-{subject}"


def row_id(table, subject_tag, table_key):
    if table == "exam_task_notes":
        return IDS[f"exam-{subject_tag}"]
    if table == "exam_sets":
        return BANK_REF[{"open": OPEN, "shut": SHUT, "feat": FEAT}[subject_tag]]
    return IDS[f"{table_key}-{subject_tag}"]


def main():
    suffix = RUN
    student = create_user(STUDENT_EMAIL, "user")
    admin = create_user(ADMIN_EMAIL, "admin")
    seed_publications()
    seed_rows()
    seed_bank_cards()
    s_tok = sign_in(STUDENT_EMAIL)
    a_tok = sign_in(ADMIN_EMAIL)

    print("== Student: table reads")
    for table, id_column, table_key in TABLES:
        for tag in ["open", "shut", "feat"]:
            rid = row_id(table, tag, table_key)
            expect = STUDENT_EXPECT[tag][table_key] if table_key in STUDENT_EXPECT[tag] else "deny"
            check(f"student {expect} {table} ({tag})", expect, rows_visible(s_tok, table, rid, id_column))

    print("== Administrator: table reads (everything)")
    for table, id_column, table_key in TABLES:
        for tag in ["open", "shut", "feat"]:
            rid = row_id(table, tag, table_key)
            check(f"admin allow {table} ({tag})", "allow", rows_visible(a_tok, table, rid, id_column))

    print("== Anonymous: table reads")
    for table, id_column, table_key in TABLES:
        for tag in ["open", "feat"]:
            rid = row_id(table, tag, table_key)
            check(f"anon deny {table} ({tag})", "deny", rows_visible(None, table, rid, id_column))

    print("== Student: exam attempts")
    exam_open = IDS["exam-open"]
    exam_shut = IDS["exam-shut"]
    exam_feat = IDS["exam-feat"]
    status, body = call("POST", "/rest/v1/rpc/start_exam_attempt", token=s_tok,
                        body={"p_exam_ref": f"db:{exam_open}", "p_extra_seconds": 0, "p_tasks": []})
    RESULTS.append((status < 300, "student starts an exam in an open subject", "allow", status))
    status, body = call("POST", "/rest/v1/rpc/start_exam_attempt", token=s_tok,
                        body={"p_exam_ref": f"db:{exam_shut}", "p_extra_seconds": 0, "p_tasks": []})
    RESULTS.append((status >= 400 and GATE_MESSAGE in json.dumps(body), "student cannot start an exam in an unpublished subject",
                    "deny", status))
    status, body = call("POST", "/rest/v1/rpc/start_exam_attempt", token=s_tok,
                        body={"p_exam_ref": f"db:{exam_feat}", "p_extra_seconds": 0, "p_tasks": []})
    feat_attempt = body if status < 300 else None
    RESULTS.append((status < 300, "student starts an exam when exams feature is published", "allow", status))

    status, body = call("POST", "/rest/v1/rpc/list_exam_attempts", token=s_tok, body={"p_subject_id": SHUT})
    RESULTS.append((status >= 400 and GATE_MESSAGE in json.dumps(body), "student cannot list attempts for an unpublished subject",
                    "deny", status))

    if feat_attempt:
        psql(f"UPDATE public.subject_feature_publications SET is_published = false WHERE subject_id = '{FEAT}' AND feature_id = 'exams'")
        status, body = call("POST", "/rest/v1/rpc/get_exam_attempt", token=s_tok, body={"p_attempt_id": feat_attempt})
        RESULTS.append((status >= 400 and GATE_MESSAGE in json.dumps(body),
                        "student cannot read an attempt after exams feature is unpublished", "deny", str(body)[:160]))
        status, body = call("POST", "/rest/v1/rpc/submit_exam_attempt", token=s_tok, body={"p_attempt_id": feat_attempt})
        RESULTS.append((status < 300 or GATE_MESSAGE not in json.dumps(body),
                        "student can still submit an own attempt after the feature is unpublished (not gated)", "allow", status))
        psql(f"UPDATE public.subject_feature_publications SET is_published = true WHERE subject_id = '{FEAT}' AND feature_id = 'exams'")

    print("== Exam bank cards: answer check and solution")

    def bank_call(token, fn, card):
        body = {"p_card_id": card} if fn == "get_exam_bank_solution" else {"p_card_id": card, "p_choices": [0]}
        return call("POST", f"/rest/v1/rpc/{fn}", token=token, body=body)

    for fn in ["check_exam_bank_answer", "get_exam_bank_solution"]:
        status, body = bank_call(s_tok, fn, BANK_CARDS["open"])
        RESULTS.append((status < 300, f"student can use {fn} on a card in an open subject", "allow", status))
        status, body = bank_call(s_tok, fn, BANK_CARDS["shut"])
        RESULTS.append((status >= 400 and GATE_MESSAGE in json.dumps(body),
                        f"student cannot use {fn} on a card in an unpublished subject", "deny", status))
        status, body = bank_call(s_tok, fn, BANK_CARDS["none"])
        RESULTS.append((status >= 400, f"student cannot use {fn} on a card without a subject", "deny", status))
        status, body = bank_call(a_tok, fn, BANK_CARDS["shut"])
        RESULTS.append((status < 300, f"administrator can use {fn} on an unpublished card", "allow", status))
        status, body = bank_call(a_tok, fn, BANK_CARDS["none"])
        RESULTS.append((status < 300, f"administrator can use {fn} on a card without a subject", "allow", status))
        status, body = bank_call(None, fn, BANK_CARDS["open"])
        RESULTS.append((status >= 400, f"anonymous cannot use {fn}", "deny", status))

    psql(f"UPDATE public.subject_feature_publications SET is_published = false WHERE subject_id = '{OPEN}' AND feature_id = 'exam_bank'")
    status, body = bank_call(s_tok, "check_exam_bank_answer", BANK_CARDS["open"])
    RESULTS.append((status >= 400 and GATE_MESSAGE in json.dumps(body),
                    "student cannot check a card after the exam bank feature is unpublished", "deny", status))
    psql(f"UPDATE public.subject_feature_publications SET is_published = true WHERE subject_id = '{OPEN}' AND feature_id = 'exam_bank'")

    status, body = call("GET", "/rest/v1/exam_bank_card_subjects?select=card_id", token=s_tok)
    RESULTS.append((status >= 300 or body == [], "student cannot read the card subject table directly", "deny", status))

    print("== Results")
    failures = 0
    for ok, label, expect, visible in RESULTS:
        if not ok:
            failures += 1
        print(f"{'PASS' if ok else 'FAIL'}  {label}  [expect {expect}, observed {visible}]")
    print(f"== {len(RESULTS) - failures} passed, {failures} failed")
    return 1 if failures else 0


if __name__ == "__main__":
    try:
        code = main()
    finally:
        cleanup()
    sys.exit(code)
