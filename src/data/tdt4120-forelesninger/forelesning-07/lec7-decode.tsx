// @ts-nocheck
// Decode-PFC (lysark 149–158, pseudokoden er lysarkets). Samme tre som bygges i Huffman-simuleringen, slik at det bare
// finnes ett tre i temaet. Bitstrengen er koden for BADE: B = 1101, A = 1100, D = 101, E = 111.
import * as React from "react";
import { F7Player } from "./lec7-player";
import { HT, HUFF_ROOT, huffPath, HuffFigure } from "./lec7-slide-sim";

export const DECODE_CODE = [
  { hdr: true, t: "Decode-PFC(T, C, n)" },
  { n: "1", ln: 1, t: "x = T.root" },
  { n: "2", ln: 2, t: "for i = 1 to n" },
  { n: "3", ln: 3, t: "  if C[i] == 0" },
  { n: "4", ln: 4, t: "    x = x.left" },
  { n: "5", ln: 5, t: "  else x = x.right" },
  { n: "6", ln: 6, t: "  if x is a leaf" },
  { n: "7", ln: 7, t: "    print x.key" },
  { n: "8", ln: 8, t: "    x = T.root" }
];

export const DECODE_BITS = "11011100101111"; // BADE

const ALLE = Object.keys(HT);
// Bladene viser tegnet, og indre noder viser summen av frekvensene under dem.
const lbl = id => (HT[id].kids ? "sum " + HT[id].f : id + " (" + HT[id].f + ")");

export function decodeSteps() {
  const out = [];
  let x = HUFF_ROOT;
  const skrevet = [];
  let i = 0;
  const snap = o => out.push(Object.assign({
    line: null, banner: "", what: "", why: "", cond: "", nxt: [],
    vars: [["x", lbl(x)]],
    counters: [["Biter lest", i], ["Tegn skrevet", skrevet.length]],
    hi: [x], path: huffPath(x).path, melding: skrevet.join(" "),
    made: ALLE, queue: [], roles: {}, zid: null, formula: "", table: null
  }, o));

  snap({
    line: "1", banner: `x = T.root: vi starter i roten (sum ${HT[HUFF_ROOT].f})`,
    what: "Vi leser bitene én og én. Hver bit forteller hvilken kant vi går ned.",
    why: "Venstre kant er 0 og høyre kant er 1, slik som i Huffman-treet."
  });

  for (const bit of DECODE_BITS) {
    i++;
    snap({
      line: "2", banner: `i = ${i}: les biten C[i] = ${bit}`,
      what: `Biten er ${bit}. Vi følger kanten fra ${lbl(x)}.`,
      vars: [["i", i], ["C[i]", bit], ["x", lbl(x)]]
    });
    snap({
      line: "3", banner: `C[i] == 0? ${bit === "0" ? "Ja" : "Nei"}`,
      cond: bit === "0" ? "C[i] = 0: venstre kant" : "C[i] = 1: høyre kant",
      vars: [["i", i], ["C[i]", bit], ["x", lbl(x)]],
      nxt: [{ n: "4", c: bit === "0" ? "ja" : "nei", tag: bit === "0" ? "ja: venstre" : "nei: høyre" }]
    });
    const kid = HT[x].kids[bit === "0" ? 0 : 1];
    snap({
      line: bit === "0" ? "4" : "5",
      banner: `x = ${bit === "0" ? "x.left" : "x.right"} = ${lbl(kid)}`,
      what: HT[kid].kids ? "Vi er ikke ved et blad ennå, så vi leser videre." : `Vi er ved bladet ${kid}.`,
      vars: [["i", i], ["C[i]", bit], ["x", lbl(kid)]]
    });
    x = kid;
    if (!HT[x].kids) {
      skrevet.push(x);
      snap({
        line: "6", banner: `x er et blad: ${x}`,
        what: `Bladet ${x} har en kode, så vi har dekodet ett tegn.`,
        vars: [["x", lbl(x)]]
      });
      snap({
        line: "7", banner: `print x.key: skriv ut ${x}`,
        what: `Utskriften så langt er ${skrevet.join(" ")}.`,
        vars: [["x", lbl(x)], ["tegn", x]]
      });
      x = HUFF_ROOT;
      snap({
        line: "8", banner: `x = T.root: start på neste tegn`,
        what: "Neste bit leses fra roten.",
        vars: [["x", lbl(x)]]
      });
    }
  }
  snap({
    line: null, banner: `Ferdig: ${skrevet.join(" ")}`,
    what: `Bitstrengen ${DECODE_BITS} er koden for B A D E. Vi har lest alle ${DECODE_BITS.length} bitene.`,
    why: "Ingen skilletegn trengs, fordi ingen kode er begynnelsen på en annen."
  });
  return out;
}
export const DECODE_STEPS = decodeSteps();

export const DECODE_VARS = [
  { name: "i", note: "nummeret på biten vi leser nå" },
  { name: "C[i]", note: "biten vi leser nå (0 = venstre, 1 = høyre)" },
  { name: "x", note: "noden vi står på i treet" },
  { name: "tegn", note: "tegn som er skrevet ut" }
];

export function SimDecode() {
  return (
    <F7Player title="Decode-PFC: les bitene fra roten, og skriv ut tegnet når du er ved et blad"
      steps={DECODE_STEPS} codeLines={DECODE_CODE} varDefs={DECODE_VARS}
      intro={"Bitstrengen 11011100101111 er koden for BADE. Den følger treet fra Huffman-simuleringen under."}
      render={st => <HuffFigure st={st} />}
      extra={st => <div style={{ fontSize: 17, fontWeight: 800, textAlign: "center" }}>Melding: {st.melding || "–"}</div>}
      extraH={34} figH={300} explH={96} />
  );
}
