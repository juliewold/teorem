import { GreedyPlayer } from "../../gradighet/Avspiller";
import { EXAMPLE_FREQUENCIES, huffmanTree } from "../../gradighet/huffmantre";
import { HuffmanDetails, HuffmanFigure } from "./Figur";
import { HUFFMAN_CODE } from "./pseudokode";
import { huffmanSteps } from "./steg";

const TREE = huffmanTree(EXAMPLE_FREQUENCIES);
const STEPS = huffmanSteps(TREE);

export function HuffmanSimulation() {
  return (
    <GreedyPlayer
      title="Huffman: slå sammen de to minste trærne (CLRS 15.3)"
      intro="Huffman bygger treet nedenfra: vi slår sammen de to minste trærne. Sjeldne tegn havner dypt, og får lange koder."
      codeTitle="Huffman"
      steps={STEPS}
      code={HUFFMAN_CODE}
      meaning={{
        "n": "antall tegn",
        "i": "nummer på sammenslåingen",
        "Q": "køen: trærne som ikke er tatt ut ennå",
        "x": "tatt ut: minste tre (venstre barn)",
        "y": "tatt ut: nest minste tre (høyre barn)",
        "z.freq": "frekvensen til z: x.freq + y.freq",
      }}
      figureHeight={270}
      figure={step => <HuffmanFigure tree={TREE} step={step} />}
      extra={step => <HuffmanDetails tree={TREE} step={step} />}
    />
  );
}
