import { GreedyPlayer } from "../../gradighet/Avspiller";
import { EXAMPLE_FREQUENCIES, huffmanTree } from "../../gradighet/huffmantre";
import { DecodeFigure } from "./Figur";
import { DECODE_PFC_CODE } from "./pseudokode";
import { decodeSteps } from "./steg";

const TREE = huffmanTree(EXAMPLE_FREQUENCIES), BITS = "101000011";
const STEPS = decodeSteps(TREE, BITS);

export function DecodePfcSimulation() {
  return (
    <GreedyPlayer
      title="Decode-PFC: les bitene fra roten, og skriv ut tegnet når du er ved et blad"
      intro="Bitstrengen 101000011 er koden for DACB. Figuren viser koden og treet som hører sammen."
      codeTitle="Decode-PFC"
      steps={STEPS}
      code={DECODE_PFC_CODE}
      meaning={{ i: "bit nr.", "C[i]": "bit", x: "node", tegn: "skrevet ut" }}
      figureWidth={455}
      figureHeight={306}
      figure={step => <DecodeFigure tree={TREE} bits={BITS} step={step} />}
    />
  );
}
