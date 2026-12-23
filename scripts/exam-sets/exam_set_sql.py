#!/usr/bin/env python3
"""Checks a stored exam set and prints the SQL that puts it in the database.

    python3 scripts/exam-sets/exam_set_sql.py <set.json> > <set.sql>

The set is a JSON file kept outside the repository, because task text and answer keys must not be public. The blocks are
described in src/components/exams/examSet/examSetModel.ts. The script never connects to a database. Loading a set again
replaces its tasks. Finished attempts keep their answers and points.
"""
import json
import re
import sys
from pathlib import Path

GAP = re.compile(r"\{\{([a-z0-9-]+)\}\}")


def block_fields(blocks):
    """(field, number of options or None) for every answer field, in the order they are shown."""
    for block in blocks:
        kind = block["type"]
        if kind == "match":
            yield from ((row["field"], len(block["columns"])) for row in block["rows"])
        elif kind == "choice":
            yield block["field"], len(block["options"])
        elif kind == "order":
            yield from ((field, len(block["pool"])) for field in block["fields"])
        elif kind == "editor":
            yield block["field"], None
        elif kind == "gaps":
            for field in GAP.findall(block["template"]):
                options = block.get("pool") or block.get("options", {}).get(field)
                yield field, len(options) if options else None


def problems(exam):
    sections = {section["key"] for section in exam["sections"]}
    keys = [task["key"] for task in exam["tasks"]]
    if len(set(keys)) != len(keys):
        yield "two tasks share a key"
    seen = set()
    for task in exam["tasks"]:
        name = task["label"]
        if task.get("section") and task["section"] not in sections:
            yield f"{name}: unknown section {task['section']}"
        shown = dict(block_fields(task["content"]["blocks"]))
        if list(shown) != [field["key"] for field in task["fields"]]:
            yield f"{name}: the fields in the text and the list of fields differ"
            continue
        solution = task["solution"]
        for part in ("read", "steps", "mistakes", "links"):
            if not solution.get(part):
                yield f"{name}: the solution lacks {part}"
        for field in task["fields"]:
            key, kind, options = field["key"], field["kind"], shown[field["key"]]
            if key in seen:
                yield f"{key}: used twice"
            seen.add(key)
            if (kind == "choice") != (options is not None):
                yield f"{key}: {kind} does not fit the block"
            elif kind == "choice" and not (field["accepted"] and all(a.isdigit() and int(a) < options for a in field["accepted"])):
                yield f"{key}: the key is not one of the options"
            elif kind == "short" and not field["accepted"]:
                yield f"{key}: no accepted answer"
            elif kind == "code" and abs(sum(c["points"] for c in field["criteria"]) - field["points"]) > 1e-6:
                yield f"{key}: the criteria do not add up to {field['points']} points"


def text(value):
    return "NULL" if value is None else "'" + str(value).replace("'", "''") + "'"


def data(value):
    return text(json.dumps(value, ensure_ascii=False)) + "::jsonb"


def sql(exam):
    ref = text(exam["ref"])
    yield "BEGIN;"
    yield ("INSERT INTO public.exam_sets (ref, subject_id, title, duration_minutes, year, session, origin, sections) VALUES ("
           f"{ref}, {text(exam['subjectId'])}, {text(exam['title'])}, {int(exam['durationMinutes'])}, {int(exam['year'])}, "
           f"{text(exam.get('session'))}, {text(exam['origin'])}, {data(exam['sections'])})\n"
           "ON CONFLICT (ref) DO UPDATE SET subject_id = EXCLUDED.subject_id, title = EXCLUDED.title, duration_minutes = EXCLUDED.duration_minutes,\n"
           "  year = EXCLUDED.year, session = EXCLUDED.session, origin = EXCLUDED.origin, sections = EXCLUDED.sections;")
    yield f"DELETE FROM public.exam_set_tasks WHERE exam_ref = {ref};"
    for i, task in enumerate(exam["tasks"]):
        key = text(task["key"])
        yield ("INSERT INTO public.exam_set_tasks (exam_ref, task_key, sort_order, label, title, section, content, solution) VALUES ("
               f"{ref}, {key}, {i}, {text(task['label'])}, {text(task['title'])}, {text(task.get('section'))}, "
               f"{data(task['content'])}, {data(task['solution'])});")
        shown = dict(block_fields(task["content"]["blocks"]))
        for j, field in enumerate(task["fields"]):
            accepted = "ARRAY[" + ", ".join(text(a) for a in field.get("accepted", [])) + "]::text[]"
            count = shown[field["key"]] if field["kind"] == "choice" else None
            yield ("INSERT INTO public.exam_set_fields (exam_ref, field_key, task_key, sort_order, kind, points, option_count, accepted, criteria) VALUES ("
                   f"{ref}, {text(field['key'])}, {key}, {j}, {text(field['kind'])}, {field['points']}, {'NULL' if count is None else count}, "
                   f"{accepted}, {data(field.get('criteria', []))});")
    yield "COMMIT;"


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    exam = json.loads(Path(sys.argv[1]).read_text())
    found = list(problems(exam))
    if found:
        sys.exit("\n".join(found))
    print("\n".join(sql(exam)))


if __name__ == "__main__":
    main()
