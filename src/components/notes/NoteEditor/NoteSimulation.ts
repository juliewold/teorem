import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

import { NoteSimulationView } from "./NoteSimulationView";

// A block that shows an interactive component from the simulation registry.
// The note stores only data-simulation-id, so the component can change without editing the note.
declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    noteSimulation: {
      insertNoteSimulation: (simulationId: string) => ReturnType;
    };
  }
}

export const NoteSimulation = Node.create({
  name: "noteSimulation",

  group: "block",

  atom: true,

  // A click on the simulation must place the caret next to it, not select the block.
  // A selected atom is replaced by the next typed character, which deleted the simulation.
  selectable: false,

  addAttributes() {
    return {
      simulationId: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-simulation-id"),
        renderHTML: (attributes) =>
          attributes.simulationId ? { "data-simulation-id": attributes.simulationId } : {},
      },
      // Optional inputs. Empty means the default example in the simulation's code is used.
      values: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-values"),
        renderHTML: (attributes) => (attributes.values ? { "data-values": attributes.values } : {}),
      },
      target: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-target"),
        renderHTML: (attributes) => (attributes.target ? { "data-target": attributes.target } : {}),
      },
      // Other values for the component, as JSON. Used for example for the list of exam ids in a section.
      props: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-props"),
        renderHTML: (attributes) => (attributes.props ? { "data-props": attributes.props } : {}),
      },
    };
  },

  parseHTML() {
    return [{ tag: "div[data-simulation-id]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes, { "data-type": "note-simulation" })];
  },

  addNodeView() {
    return ReactNodeViewRenderer(NoteSimulationView);
  },

  addCommands() {
    return {
      insertNoteSimulation:
        (simulationId: string) =>
        ({ commands }) =>
          commands.insertContent({ type: this.name, attrs: { simulationId } }),
    };
  },
});
