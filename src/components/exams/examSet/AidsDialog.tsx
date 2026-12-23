import "./examSet.css";
import { Dialog } from "../../ui/Dialog/Dialog";
import { Blocks } from "./Blocks";
import type { ExamSetSection } from "./examSetModel";

/** Hjelpemidlene som er lov på eksamen. Klokken går mens vinduet er åpent. */
export function AidsDialog({ sections, onClose }: { sections: ExamSetSection[]; onClose: () => void }) {
  return (
    <Dialog title="Tillatte hjelpemidler" size="large" onClose={onClose}>
      <div className="exam-set exam-aids">
        {sections.map((section, i) => (
          <details key={section.key} open={i === 0}>
            <summary>{section.title}</summary>
            <Blocks blocks={section.blocks} />
          </details>
        ))}
      </div>
    </Dialog>
  );
}
