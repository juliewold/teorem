import { Extension } from "@tiptap/core";

// Markerer en vanlig tabell som steg-for-steg-tabell. Forelesningen viser da én rad om gangen.
// Tabellen er vanlig tabell i editoren, og markeringen lagres som data-stepper="true".
declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    stepperTable: {
      setStepperTable: () => ReturnType;
    };
  }
}

export const StepperTable = Extension.create({
  name: "stepperTable",

  addGlobalAttributes() {
    return [
      {
        types: ["table"],
        attributes: {
          stepper: {
            default: null,
            parseHTML: (element) => (element.getAttribute("data-stepper") === "true" ? "true" : null),
            renderHTML: (attributes) => (attributes.stepper ? { "data-stepper": "true" } : {}),
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setStepperTable:
        () =>
        ({ commands }) =>
          commands.updateAttributes("table", { stepper: "true" }),
    };
  },
});
