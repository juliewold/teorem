import { LENGTH_COLOURS, VARIABLE_COLOURS } from "./farger";

function Head({ id, colour }: { id: string; colour: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: colour }} />
    </marker>
  );
}

/** Arrow heads in the colours of the variables. `arrowHead` in farger.ts picks one. */
export function ArrowHeads() {
  return (
    <defs>
      {Object.entries(VARIABLE_COLOURS).map(([key, colour]) => <Head key={key} id={"ah6-" + key} colour={colour} />)}
      <Head id="ah6-grey" colour="#94a3b8" />
    </defs>
  );
}

/** Arrow heads in the colours of the rod lengths, with the ids «<id>-1» to «<id>-4». */
export function LengthArrowHeads({ id }: { id: string }) {
  return <defs>{LENGTH_COLOURS.slice(1).map((colour, k) => <Head key={k} id={`${id}-${k + 1}`} colour={colour} />)}</defs>;
}
