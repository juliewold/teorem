import { useState } from "react";
import { subjects } from "../../../subjects/registry";
import { generateTopicsForSubject } from "../../../services/concepts/knowledgeBaseService";
import { Button } from "../../../components/ui/Button/Button";
import "./KnowledgeBasePage.css";

export function KnowledgeBasePage() {
  const [subjectId, setSubjectId] = useState(subjects[0].id);
  const [isGeneratingKnowledgeBase, setIsGeneratingKnowledgeBase] = useState(false);
  const [knowledgeBaseMessage, setKnowledgeBaseMessage] = useState<string | null>(null);
  const subject = subjects.find(item => item.id === subjectId);
  const handleGenerateKnowledgeBase = async () => {
    if (!subjectId || isGeneratingKnowledgeBase) {
      return;
    }

    const shouldGenerate = window.confirm(
      `Vil du generere temaene for ${subject?.code ?? "dette faget"} fra notatene? ` +
        "Eksisterende temaer beholdes. Flashcards lages per tema på flashcard-siden.",
    );

    if (!shouldGenerate) {
      return;
    }

    setIsGeneratingKnowledgeBase(true);
    setKnowledgeBaseMessage(null);

    try {
      const result = await generateTopicsForSubject(
        subjectId,
        subject?.name ?? subjectId,
      );

      setKnowledgeBaseMessage(
        (result.structureStatus === "no-content"
          ? "Ingen notater med tekstinnhold, så det ble ikke laget temaer. "
          : result.structureStatus === "not-requested"
            ? "Fagets temaer finnes allerede og er beholdt. "
            : "Temaene er laget fra notatene. ") +
          `${result.topicsCreated} temaer og ` +
          `${result.subtopicsCreated} undertemaer opprettet. ` +
          `${result.topicsReused} temaer og ${result.subtopicsReused} undertemaer gjenbrukt. ` +
          `${result.notesOrganized} notater organisert.` +
          (result.skippedNoteTitles.length > 0
            ? ` ${result.skippedNoteTitles.length} notater ble hoppet over fordi AI-svaret ikke ble godtatt. Kjør knappen igjen for å prøve dem på nytt.`
            : ""),
      );
    } catch (error) {
      console.error("Kunne ikke generere kunnskapsbase:", error);

      setKnowledgeBaseMessage(
        (error instanceof Error ? `${error.message} ` : "Genereringen ble avbrutt. ") +
          "Eksisterende begreper og koblinger er bevart. " +
          "Noe nytt innhold kan være lagret før feilen. Du kan prøve igjen.",
      );
    } finally {
      setIsGeneratingKnowledgeBase(false);
    }
  };

  return <main className="page-container">
    <h1>AI-kunnskapsbase</h1>
    <label>Velg fag <select value={subjectId} disabled={isGeneratingKnowledgeBase} onChange={event => setSubjectId(event.target.value)}>
      {subjects.map(item => <option key={item.id} value={item.id}>{item.code} · {item.name}</option>)}
    </select></label>
        <section className="subject-knowledge-base">
          <div>
            <p className="page-label">AI-kunnskapsbase</p>
            <h2>Bygg begreper automatisk</h2>
            <p>
              Analyser fagets notater og opprett begreper og forklaringer
              automatisk.
            </p>
          </div>

          <Button
            onClick={() => void handleGenerateKnowledgeBase()}
            disabled={isGeneratingKnowledgeBase}
          >
            {isGeneratingKnowledgeBase
              ? "Genererer kunnskapsbase..."
              : "Generer kunnskapsbase"}
          </Button>

          {knowledgeBaseMessage && <p>{knowledgeBaseMessage}</p>}
        </section>

  </main>;
}
