import { useId, useState, type ComponentType, type ReactNode } from "react";
import { Code, Play } from "lucide-react";

export type FlashcardLearningAids = {
  Pseudocode?: ComponentType<{ active: string[] }>;
  Simulation?: ComponentType<{ showCode: boolean }>;
  explanation?: ReactNode;
  analysisLines?: string[];
};

export function LearningAidControls({ aids, answered }: {
  aids: FlashcardLearningAids;
  answered: boolean;
}) {
  const codeId = useId();
  const simulationId = useId();
  const [showCode, setShowCode] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const { Pseudocode, Simulation } = aids;

  if (!Pseudocode && !Simulation) return null;

  return (
    <div className="flashcard-learning-aids">
      <div className="flashcard-learning-aid-controls">
        {Pseudocode && (
          <button type="button" className="flashcard-secondary-button" aria-expanded={showCode}
            aria-controls={showSimulation ? simulationId : codeId} onClick={() => setShowCode(!showCode)}>
            <Code size={16} aria-hidden="true" /> {showCode ? "Skjul pseudokode" : "Vis pseudokode"}
          </button>
        )}
        {Simulation && (
          <button type="button" className="flashcard-secondary-button" aria-expanded={showSimulation}
            aria-controls={simulationId} onClick={() => {
              if (!showSimulation && Pseudocode) setShowCode(true);
              setShowSimulation(!showSimulation);
            }}>
            <Play size={16} aria-hidden="true" /> {showSimulation ? "Skjul simulering" : "Vis simulering"}
          </button>
        )}
      </div>

      {Pseudocode && (
        <div className="flashcard-learning-aid-panel" id={codeId} hidden={!showCode || showSimulation}>
          {showCode && !showSimulation && <Pseudocode active={answered ? aids.analysisLines ?? [] : []} />}
        </div>
      )}
      {Simulation && (
        <div className="flashcard-learning-aid-panel" id={simulationId} hidden={!showSimulation}>
          {showSimulation && <Simulation showCode={showCode || !Pseudocode} />}
        </div>
      )}
    </div>
  );
}
