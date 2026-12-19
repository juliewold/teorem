#!/usr/bin/env python3
"""Read-only plan for publishing a content store to production.

Compares the store with a snapshot of the target database and prints what publishing would do:
created, updated, unchanged and refused rows, with ids and counts only. It never prints note text,
and it never writes. publish-content.sh runs it before any production write, and it refuses to
publish when there is a blocker.

Usage:
  production-plan.py <innholdslager> <snapshot-mappe> <bildeliste>

The snapshot folder holds tab-separated files written by publish-content.sh with a read-only query:
  p-topics.tsv      id, subject, name, sort_order
  p-subtopics.tsv   id, topic_id, name, sort_order
  p-folders.tsv     id, subject, name, topic_id, parent_id, sort_order, color_index
  p-notes.tsv       id, subject, slug, md5(title), md5(description), md5(content), length(content),
                    content_json text, folder_id, sort_order, lecture_key, theme_no, subtopic_id
  p-links.tsv       note_id, subtopic_id
  p-intros.tsv      topic_id, md5(introduction), length(introduction)

The image list holds one object path per line from the production bucket note-images.
Exit status: 0 when nothing blocks, 1 when a blocker exists, 2 on usage or input errors.
"""
import hashlib
import json
import os
import re
import sys

SCHEME = re.compile(r"supabase-storage://note-images/([^\"'\s<>?#]+)")


def fail(message, code=2):
    print(message, file=sys.stderr)
    sys.exit(code)


def read_rows(path, width):
    if not os.path.isfile(path):
        fail(f"Mangler snapshot-fil: {os.path.basename(path)}")
    rows = []
    with open(path, encoding="utf-8") as f:
        for line in f.read().split("\n"):
            if line == "":
                continue
            parts = line.split("\t")
            if len(parts) != width:
                fail(f"{os.path.basename(path)}: forventet {width} felt, fant {len(parts)}")
            rows.append(parts)
    return rows


def read_store_table(store, relative, header):
    path = os.path.join(store, relative)
    if not os.path.isfile(path):
        return []
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    if not lines or lines[0] != "\t".join(header):
        fail(f"{relative}: ugyldig overskrift")
    return [dict(zip(header, line.split("\t"))) for line in lines[1:]]


def md5(text):
    return hashlib.md5(text.encode("utf-8")).hexdigest()


def blank(value):
    return "" if value in (None, "") else value


def main():
    if len(sys.argv) != 4:
        fail(__doc__.strip().splitlines()[0] + "\nBruk: production-plan.py <innholdslager> <snapshot-mappe> <bildeliste>")
    store, snap, image_list = sys.argv[1:4]
    if not os.path.isdir(store):
        fail(f"Fant ikke innholdslageret: {store}")
    if not os.path.isfile(image_list):
        fail(f"Fant ikke bildelisten: {image_list}")

    with open(image_list, encoding="utf-8") as f:
        images_in_production = {line.strip() for line in f if line.strip()}

    # --- Snapshot of production --------------------------------------------------------------
    prod_topics = {r[0]: r for r in read_rows(os.path.join(snap, "p-topics.tsv"), 4)}
    prod_subtopics = {r[0]: r for r in read_rows(os.path.join(snap, "p-subtopics.tsv"), 4)}
    prod_folders = {r[0]: r for r in read_rows(os.path.join(snap, "p-folders.tsv"), 7)}
    prod_notes = {r[0]: r for r in read_rows(os.path.join(snap, "p-notes.tsv"), 13)}
    prod_slug_owner = {(r[1], r[2]): r[0] for r in prod_notes.values()}
    prod_links = {}
    for note_id, subtopic_id in read_rows(os.path.join(snap, "p-links.tsv"), 2):
        prod_links.setdefault(note_id, set()).add(subtopic_id)
    prod_intros = {r[0]: r for r in read_rows(os.path.join(snap, "p-intros.tsv"), 3)}

    counts = {}
    blockers = []

    def count(entity, action):
        counts.setdefault(entity, {}).setdefault(action, 0)
        counts[entity][action] += 1

    # --- Structure ---------------------------------------------------------------------------
    store_topics = read_store_table(store, "structure/topics.tsv", ["id", "subject", "name", "sort_order"])
    for t in store_topics:
        p = prod_topics.get(t["id"])
        if p is None:
            count("topics", "created")
        elif [p[1], p[2], p[3]] != [t["subject"], t["name"], t["sort_order"]]:
            count("topics", "updated")
        else:
            count("topics", "unchanged")

    store_subtopics = read_store_table(store, "structure/subtopics.tsv", ["id", "topic_id", "name", "sort_order"])
    for s in store_subtopics:
        p = prod_subtopics.get(s["id"])
        if p is None:
            count("subtopics", "created")
        elif [p[1], p[2], p[3]] != [s["topic_id"], s["name"], s["sort_order"]]:
            count("subtopics", "updated")
        else:
            count("subtopics", "unchanged")

    store_folders = read_store_table(
        store, "structure/folders.tsv", ["id", "subject", "name", "topic_id", "parent_id", "sort_order", "color_index"])
    for f in store_folders:
        p = prod_folders.get(f["id"])
        fields = [f["subject"], f["name"], blank(f["topic_id"]), blank(f["parent_id"]),
                  blank(f["sort_order"]), blank(f["color_index"])]
        if p is None:
            count("folders", "created")
        elif [p[1], p[2], p[3], p[4], p[5], p[6]] != fields:
            count("folders", "updated")
        else:
            count("folders", "unchanged")

    # --- Notes -------------------------------------------------------------------------------
    store_notes = read_store_table(store, "manifest.tsv", [
        "id", "subject", "slug", "title", "description", "file", "folder_id", "sort_order",
        "lecture_key", "theme_no", "subtopic_id", "subtopic_link_ids", "content_json_file"])
    store_ids = {n["id"] for n in store_notes}
    needs_images = []
    for n in store_notes:
        where = f"{n['subject']}/{n['slug']}"
        with open(os.path.join(store, n["file"]), "rb") as f:
            content = f.read().decode("utf-8")
        json_text = None
        if n["content_json_file"]:
            with open(os.path.join(store, n["content_json_file"]), "rb") as f:
                json_text = f.read().decode("utf-8")
        lecture = blank(n["lecture_key"]) or None
        theme = blank(n["theme_no"]) or None
        p = prod_notes.get(n["id"])
        if p is None:
            owner = prod_slug_owner.get((n["subject"], n["slug"]))
            if owner is not None:
                blockers.append(f"{where}: slugen er i bruk av et annet notat-id i produksjon")
                continue
            action = "created"
        else:
            if (p[1], p[2]) != (n["subject"], n["slug"]):
                blockers.append(f"{where}: fag eller slug til et eksisterende notat ville endret seg")
                continue
            if content == "" and int(p[6] or 0) > 0:
                blockers.append(f"{where}: lageret har tomt innhold der produksjon har innhold")
                continue
            prod_json = p[7] or None
            json_same = json_text is None or (prod_json is not None and json.loads(prod_json) == json.loads(json_text))
            if md5(content) != p[5] and json_text is not None and json_same:
                blockers.append(f"{where}: HTML er endret, men content_json er den lagrede versjonen")
                continue
            fields = [md5(n["title"]), md5(n["description"]), md5(content), blank(n["folder_id"]) or "",
                      blank(n["sort_order"]), lecture or "", theme or "", blank(n["subtopic_id"]) or ""]
            current = [p[3], p[4], p[5], p[8], p[9], p[10], p[11], p[12]]
            changed = fields != current or not json_same
            action = "updated" if changed else "unchanged"
        count("notes", action)
        if action != "unchanged":
            needs_images.append((where, content + (json_text or "")))

        # note_subtopics holds exactly the link ids from the store. The primary subtopic is stored separately.
        wanted = {s for s in n["subtopic_link_ids"].split(",") if s}
        have = prod_links.get(n["id"], set()) if p is not None else set()
        if p is None:
            if wanted:
                count("links", "created")
        elif wanted != have:
            count("links", "updated")
        else:
            count("links", "unchanged")

    kept_only_in_production = sorted(i for i in prod_notes if i not in store_ids)
    for where, text in needs_images:
        for path in sorted(set(SCHEME.findall(text))):
            if path not in images_in_production:
                blockers.append(f"{where}: bildet {path} finnes ikke i produksjonsbøtten")

    # --- Topic introductions ----------------------------------------------------------------
    store_topic_ids = {t["id"] for t in store_topics}
    for topic_id, rel in [(r["topic_id"], r["file"]) for r in read_store_table(
            store, "structure/topic_introductions.tsv", ["topic_id", "file"])]:
        with open(os.path.join(store, rel), "rb") as f:
            text = f.read().decode("utf-8")
        p = prod_intros.get(topic_id)
        prod_has_text = p is not None and int(p[2] or 0) > 0
        if topic_id not in store_topic_ids:
            blockers.append(f"tema {topic_id}: introduksjonen peker på et tema som ikke finnes i lageret")
        elif text == "":
            count("introductions", "refused" if prod_has_text else "unchanged")
            if prod_has_text:
                blockers.append(f"tema {topic_id}: tom introduksjon kan ikke erstatte lagret tekst")
        elif p is None or p[1] is None or p[1] == "":
            count("introductions", "created")
        elif p[1] != md5(text):
            count("introductions", "updated")
        else:
            count("introductions", "unchanged")

    # --- Report --------------------------------------------------------------------------------
    print(f"Lager: {len(store_topics)} temaer, {len(store_subtopics)} undertemaer, {len(store_folders)} mapper, "
          f"{len(store_notes)} notater.")
    for entity in ("topics", "subtopics", "folders", "notes", "links", "introductions"):
        values = counts.get(entity, {})
        summary = ", ".join(f"{action} {values.get(action, 0)}" for action in
                            ("created", "updated", "unchanged", "refused") if values.get(action, 0) or action != "refused")
        print(f"{entity}: {summary}")
    print(f"Produksjon har notater som ikke står i lageret (beholdes): {len(kept_only_in_production)}")
    if blockers:
        print(f"Blokkerende funn: {len(blockers)}. Ingenting er publisert.")
        for line in blockers[:50]:
            print(f"  - {line}")
        sys.exit(1)
    print("Ingen blokkerende funn. Ingenting er skrevet.")


if __name__ == "__main__":
    main()
