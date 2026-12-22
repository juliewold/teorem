export type ConceptSelection =
  | {
      type: "text";
      from: number;
      to: number;
    }
  | {
      type: "formula";
      from: number;
    };
