import { mergeAttributes, Node } from "@tiptap/core";
import "./WorkedSolution.css";

// En utregning som kan skjules, med vanlig innhold inni: overskrifter, avsnitt, formler og kode.
// Første overskrift er tittelen. Hver senere overskrift er ett steg. Forelesningene bruker LessonSteps i en LectureFold.
declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    workedSolution: {
      insertWorkedSolution: () => ReturnType;
    };
  }
}

export const WorkedSolution = Node.create({
  name: "workedSolution",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [{ tag: "div[data-type='worked-solution']", contentElement: ".note-worked-solution-body" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, { "data-type": "worked-solution", class: "note-worked-solution" }),
      ["div", { class: "note-worked-solution-body" }, 0],
    ];
  },

  addCommands() {
    return {
      insertWorkedSolution:
        () =>
        ({ commands }) =>
          commands.insertContent({
            type: this.name,
            content: [
              { type: "heading", attrs: { level: 3 }, content: [{ type: "text", text: "Utregning" }] },
              { type: "paragraph" },
            ],
          }),
    };
  },
});
