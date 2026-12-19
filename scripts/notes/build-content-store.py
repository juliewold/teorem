#!/usr/bin/env python3
"""Builds a private content store from the JSON output of production-export/*.sql.

Usage: build-content-store.py <export-dir> <store-dir>

The store is written in the format that publish-content.sh reads. Text is written byte for byte
from the database (base64 in the export), and the checksums are compared with the database
checksums. Existing files in the store are not removed; run this into an empty directory.
"""
import base64
import hashlib
import json
import os
import re
import sys

SLUG = re.compile(r"^[a-z0-9][a-z0-9-]*$")
SUBJECT = re.compile(r"^[a-z][a-z0-9-]*$")


def load(export_dir, name):
    with open(os.path.join(export_dir, f"r-{name}.json"), encoding="utf-8") as fh:
        data = json.load(fh)
    return data.get("rows", [])


def text(b64):
    return base64.b64decode(b64).decode("utf-8") if b64 else ""


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def main():
    if len(sys.argv) != 3:
        fail(__doc__.strip())
    export_dir, store = sys.argv[1], sys.argv[2]
    if os.path.exists(store) and os.listdir(store):
        fail(f"{store} finnes og er ikke tom. Bygg i en tom mappe.")
    os.makedirs(os.path.join(store, "notes"), exist_ok=True)
    os.makedirs(os.path.join(store, "structure"), exist_ok=True)

    topics = load(export_dir, "topics")
    subtopics = load(export_dir, "subtopics")
    folders = load(export_dir, "folders")
    notes = load(export_dir, "notes")
    links = load(export_dir, "links")

    def write(path, lines):
        with open(os.path.join(store, path), "w", encoding="utf-8", newline="\n") as fh:
            fh.write("\n".join(lines) + "\n")

    def clean(value, where):
        if value != value.strip() or "\t" in value or "\n" in value or "\r" in value:
            fail(f"{where}: tekst har tabulator, linjeskift eller mellomrom i kanten")
        return value

    write("structure/topics.tsv", ["\t".join(["id", "subject", "name", "sort_order"])] + [
        "\t".join([t["id"], t["subject_id"], clean(text(t["name_b64"]), t["id"]), str(t["sort_order"])])
        for t in topics])
    write("structure/subtopics.tsv", ["\t".join(["id", "topic_id", "name", "sort_order"])] + [
        "\t".join([s["id"], s["topic_id"], clean(text(s["name_b64"]), s["id"]), str(s["sort_order"])])
        for s in subtopics])
    write("structure/folders.tsv", ["\t".join(["id", "subject", "name", "topic_id", "parent_id", "sort_order",
                                               "color_index"])] + [
        "\t".join([f["id"], f["subject_id"], clean(text(f["name_b64"]), f["id"]), f["topic_id"] or "",
                   f["parent_id"] or "", "" if f["sort_order"] is None else str(f["sort_order"]),
                   str(f["color_index"])]) for f in folders])

    by_note = {}
    for link in links:
        by_note.setdefault(link["note_id"], []).append(link["subtopic_id"])

    manifest = ["\t".join(["id", "subject", "slug", "title", "description", "file", "folder_id", "sort_order",
                           "lecture_key", "theme_no", "subtopic_id", "subtopic_link_ids", "content_json_file"])]
    problems = []
    for n in notes:
        subject, slug = n["subject_id"], n["slug"]
        if not SUBJECT.match(subject) or not SLUG.match(slug):
            problems.append(f"ugyldig fag/slug: {subject}/{slug}")
            continue
        content = base64.b64decode(n["content_b64"])
        if hashlib.md5(content).hexdigest() != n["content_md5"]:
            fail(f"md5 stemmer ikke for content i {subject}/{slug}")
        html_name = f"notes/{subject}-{slug}.html"
        with open(os.path.join(store, html_name), "wb") as fh:
            fh.write(content)
        json_name = ""
        if n["content_json_b64"] is not None:
            payload = base64.b64decode(n["content_json_b64"])
            if hashlib.md5(payload).hexdigest() != n["content_json_md5"]:
                fail(f"md5 stemmer ikke for content_json i {subject}/{slug}")
            json_name = f"notes/{subject}-{slug}.json"
            with open(os.path.join(store, json_name), "wb") as fh:
                fh.write(payload)
        ids = ",".join(sorted(by_note.get(n["id"], [])))
        manifest.append("\t".join([
            n["id"], subject, slug,
            clean(text(n["title_b64"]), f"{subject}/{slug} tittel"),
            clean(text(n["description_b64"]), f"{subject}/{slug} beskrivelse"),
            html_name, n["folder_id"] or "", str(n["sort_order"]),
            "", "", n["subtopic_id"] or "", ids, json_name]))
    write("manifest.tsv", manifest)
    if problems:
        fail("\n".join(problems))
    print(f"Bygget: {len(topics)} temaer, {len(subtopics)} undertemaer, {len(folders)} mapper, "
          f"{len(notes)} notater, {len(links)} koblinger")


if __name__ == "__main__":
    main()
