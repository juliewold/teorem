// @ts-nocheck
// Forelesning 7: F7Player er bare en innpakning rundt Sim7 (felles ramme, Mac-kodevindu, variabelpanel og gul boks).
// Simuleringene bruker den samme API-en som før. Tekstfeltene i stegene er banner (overskrift i gul boks),
// what (forklaring), cond (sammenligning) og why (hvorfor). Variabelnavn og -farger står i lec7-farger.tsx.
import * as React from "react";
import { Sim7 } from "./lec7-felles";

export function F7Player({ title, steps, render, extra, codeLines, varDefs, intro, figH = 300, extraH = 0, explH = 96, figW = 520, gulVariant = null }) {
  const desc = {};
  (varDefs || []).forEach(d => { desc[d.name] = d.note; });
  return (
    <Sim7
      title={title}
      steps={steps}
      code={codeLines}
      noCode={!codeLines}
      renderFigure={st => render(st)}
      figW={figW}
      figH={figH}
      extra={extra}
      extraH={extraH}
      minYellow={explH}
      desc={desc}
      intro={intro}
      gulVariant={gulVariant}
    />
  );
}
