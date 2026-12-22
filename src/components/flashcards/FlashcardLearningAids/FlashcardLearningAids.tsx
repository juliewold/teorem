import { Button } from "../../ui/Button/Button";
import { useId, useState, type ComponentType, type ReactNode } from "react";
import { Code, Play } from "lucide-react";

export type FlashcardLearningAids = {
  Pseudocode?: ComponentType<{ active: string[] }>;
  Simulation?: ComponentType<{ showCode: boolean }>;
  explanation?: ReactNode;
  analysisLines?: string[];
};

export function LearningAidControls({ aids, answered, children }: {
  aids: FlashcardLearningAids;
  answered: boolean;
  children: ReactNode;
}) {
  const codeId = useId();
  const simulationId = useId();
  const [showCode, setShowCode] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const { Pseudocode, Simulation } = aids;

  if (!Pseudocode && !Simulation) return children;

  return (
    <div className="flashcard-learning-aids">
      <div className="flashcard-learning-aid-controls">
        {Pseudocode && (
          <Button variant="secondary" className="flashcard-secondary-button" aria-expanded={showCode}
            aria-controls={showSimulation ? simulationId : codeId} onClick={() => setShowCode(!showCode)}>
            <Code size={16} aria-hidden="true" /> {showCode ? "Skjul pseudokode" : "Vis pseudokode"}
          </Button>
        )}
        {Simulation && (
          <Button variant="secondary" className="flashcard-secondary-button" aria-expanded={showSimulation}
            aria-controls={simulationId} onClick={() => setShowSimulation(!showSimulation)}>
            <Play size={16} aria-hidden="true" /> {showSimulation ? "Skjul simulering" : "Vis simulering"}
          </Button>
        )}
      </div>

      {children}

      {Pseudocode && (
        <div className="flashcard-learning-aid-panel" id={codeId} hidden={!showCode || showSimulation}>
          {showCode && !showSimulation && <Pseudocode active={answered ? aids.analysisLines ?? [] : []} />}
        </div>
      )}
      {Simulation && (
        <div className="flashcard-learning-aid-panel" id={simulationId} hidden={!showSimulation}>
          {showSimulation && <Simulation showCode={showCode} />}
        </div>
      )}
    </div>
  );
}
