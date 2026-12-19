import { Suspense } from "react";
import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";

import {
  BS_DEFAULT_TARGET,
  BS_DEFAULT_VALUES,
} from "../../../data/note-simulations/binarySearchInput";
import { findNoteSimulation } from "../../../data/note-simulations/registry";
import { BinarySearchInputs } from "./BinarySearchInputs";
import "./NoteSimulation.css";

// Shows a registered simulation inside the note. Unknown ids show a visible warning,
// so a typo in the note is noticed instead of silently disappearing.
// In the editor, simulations with input (list and search value) show fields for it.
export function NoteSimulationView({ node, updateAttributes, editor }: NodeViewProps) {
  const simulationId = String(node.attrs.simulationId ?? "");
  const simulation = findNoteSimulation(simulationId);
  const values = (node.attrs.values as string | null) ?? undefined;
  const target = (node.attrs.target as string | null) ?? undefined;

  return (
    <NodeViewWrapper className="note-simulation" data-simulation-id={simulationId} contentEditable={false}>
      {simulation ? (
        <>
          {simulation.editableInput && editor.isEditable && (
            <BinarySearchInputs
              values={values ?? BS_DEFAULT_VALUES}
              target={target ?? BS_DEFAULT_TARGET}
              onChange={next => updateAttributes(next)}
            />
          )}
          <Suspense fallback={<div className="note-simulation-loading">Laster simulering …</div>}>
            <simulation.Component values={values} target={target} />
          </Suspense>
        </>
      ) : (
        <div className="note-simulation-missing" role="alert">
          Ukjent simulering: {simulationId || "(mangler id)"}
        </div>
      )}
    </NodeViewWrapper>
  );
}
