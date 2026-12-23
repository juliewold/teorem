import { subjectConfig } from "./subjectConfig";
import { subjectOrigin, withSubjectOrigin } from "./subjectOrigin";

export type SubjectParent = { to: string; label: string };

export function subjectParent(subjectId: string, rest: string, search: string): SubjectParent {
  const base = `/fag/${encodeURIComponent(subjectId)}`;
  const parts = rest.split("/").filter(Boolean);
  const [section, item, detail, view, task] = parts;
  const parent = (path: string, label: string) => ({ to: withSubjectOrigin(base + path, search), label });

  // pensum, ressurser and oving are old anchors on the subject page itself, so they go where the subject page goes.
  if (!section || ["pensum", "ressurser", "oving"].includes(section)) {
    const origin = subjectOrigin(search);
    return { to: origin.to, label: origin.params.fra === "din-side" ? "Min side" : "Fag" };
  }

  switch (section) {
    case "notater": if (item) return parent("/notater", "Notater"); break;
    case "mine-notater": if (item) return parent("/mine-notater", "Mine notater"); break;
    case "pdfs": if (item) return parent("/pdfs", "Forelesningsnotater"); break;
    case "flashcards": if (item) return parent("/flashcards", "Flashcards"); break;
    case "tema":
      if (detail && detail !== "undertema") return parent("/tema", "Pensumgjennomgang");
      if (detail === "undertema") return parent(`/tema/${item}`, "Tema");
      if (item) return parent("/tema", "Pensumgjennomgang");
      break;
    case "forelesninger":
      if (item !== undefined && item === subjectConfig(subjectId).algorithmBankSegment && detail) {
        return { to: base + "/forelesninger/alg" + search, label: "Algoritmebanken" };
      }
      if (/^f\d+[ab]?$/.test(item ?? "") && detail && detail !== "0") {
        return parent(`/forelesninger/${item}`, "Forelesning");
      }
      // The subject page is the table of contents for the lectures, so pages in the lecture module go back there.
      if (item) return parent("", "Fagsiden");
      break;
    case "videoer": {
      const params = new URLSearchParams(search);
      if (params.has("tema") || params.has("video")) return parent("/videoer", "Videoer");
      break;
    }
    case "eksamen":
      if (task) return parent(`/eksamen/${item}/${detail}/${view}`, "Eksamen");
      // Both tabs of the exam overview go back to the subject page. Pages below a tab go back to the overview.
      if (item === "forsok" && !detail) return parent("", "Fagsiden");
      if (item) return parent("/eksamen", "Eksamen");
      break;
    case "studieplan": return parent("/fremdrift", "Fremdrift");
    case "bok": return parent("/studieplan", "Studieplan og bøker");
  }

  return parent("", "Fagsiden");
}
