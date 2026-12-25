import { rt } from "../../../../../components/lesson/teachingText";

/** A formula with three clauses in 3-CNF. */
export function ThreeCnfFormula() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "transparent", padding: 6, fontSize: 16, textAlign: "center" }}>
        {rt("$(x \\vee y \\vee \\neg z) \\wedge (\\neg y \\vee w \\vee u) \\wedge (\\neg v \\vee \\neg x \\vee \\neg z)$")}
      </div>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Tre ledd, og hvert ledd har nøyaktig $3$ literaler. Det er 3-CNF-form. Ledd 1 er $x \\vee y \\vee \\neg z$.")}</figcaption>
    </figure>
  );
}
