import { lcsTables } from "../../dynamisk-programmering/lcs";
import { copyTable, emptyTable, type Arrow, type TableStep, type Variable } from "../../dynamisk-programmering/steg";

export function lcsLengthSteps(X: string, Y: string) {
  const m = X.length, n = Y.length, { c, b } = lcsTables(X, Y);
  const steps: TableStep[] = [], table = emptyTable(m + 1, n + 1);
  const add = (line: number, heading: string, text: string, { cell = null, arrows = [], vars = [], sources }: Partial<TableStep> = {}) =>
    steps.push({ line: String(line), heading, text, table: copyTable(table), cell, arrows, vars, sources });

  add(1, "Tabellen c er tom. Rader er prefikser av X, og kolonner er prefikser av Y.", "Rad i står for X[1..i] og kolonne j for Y[1..j]. Celle (i, j) skal inneholde lengden av LCS for de to prefiksene.");
  add(2, `for i = 1 til ${m}`, "Først kolonne 0: et tomt prefiks av Y gir ingen felles tegn.", { vars: [["i", 1]] });
  for (let i = 1; i <= m; i++) {
    table[i][0] = 0;
    add(3, `c[${i}, 0] = 0`, `Et tomt prefiks av Y gir lengde 0 mot X[1..${i}].`, { cell: { i, j: 0 }, vars: [["i", i], ["j", 0]] });
  }
  add(4, `for j = 0 til ${n}`, "Så rad 0: et tomt prefiks av X gir lengde 0 mot alle prefikser av Y.");
  for (let j = 0; j <= n; j++) {
    table[0][j] = 0;
    add(5, `c[0, ${j}] = 0`, `Et tomt prefiks av X gir lengde 0 mot Y[1..${j}].`, { cell: { i: 0, j }, vars: [["j", j]] });
  }
  add(6, `Nå fyller vi resten, rad for rad: i = 1 til ${m}, og innen hver rad j = 1 til ${n}.`, "Hver celle bruker bare celler som allerede er fylt ut. Pilene viser hvilke celler som hentes.");
  for (let i = 1; i <= m; i++) {
    add(6, `i = ${i}: X[${i}] = ${X[i - 1]}`, `Vi går gjennom rad ${i}, der tegnet er ${X[i - 1]}.`, { vars: [["i", i]] });
    for (let j = 1; j <= n; j++) {
      const x = X[i - 1], y = Y[j - 1], value = c[i][j], cell = { i, j }, vars: Variable[] = [["i", i], ["j", j]], withValue: Variable[] = [...vars, ["c", value]];
      add(8, `X[${i}] = ${x}, Y[${j}] = ${y}: ${x === y ? "like" : "ulike"}`,
        x === y ? `Tegnene er like, så cellen (${i}, ${j}) bruker diagonalen og legger til 1.` : "Tegnene er ulike, så vi må sammenligne cellen over og cellen til venstre.", { cell, vars });
      if (b[i][j] === "↖") {
        const before = c[i - 1][j - 1], arrows: Arrow[] = [{ from: cell, to: { i: i - 1, j: j - 1 }, colour: "i" }];
        add(9, `c[${i}, ${j}] = c[${i - 1}, ${j - 1}] + 1 = ${before} + 1 = ${value}`,
          `Diagonalcellen (${i - 1}, ${j - 1}) er ${before}. Tegnet ${x} står i begge ordene, så det kan være med i en lengste felles delsekvens. Vi legger til 1 og bruker diagonalcellen.`,
          { cell, arrows, sources: arrows, vars: withValue });
        table[i][j] = value;
        add(10, `b[${i}, ${j}] = ↖`, "Pilen ↖ betyr at verdien kom fra diagonalen. Vi lagrer den nå, fordi det er herfra løsningen skal hentes senere.", { cell, arrows, vars: withValue });
        continue;
      }
      const above = c[i - 1][j], left = c[i][j - 1];
      const up: Arrow = { from: cell, to: { i: i - 1, j }, colour: "n" }, back: Arrow = { from: cell, to: { i, j: j - 1 }, colour: "p" };
      add(11, `max(c[${i - 1}, ${j}], c[${i}, ${j - 1}]) = max(${above}, ${left}) = ${value}`,
        `Tegnene er ulike, så vi dropper ett av dem. Over dropper vi X[${i}], til venstre dropper vi Y[${j}]. Vi tar den største. Ved likhet tar vi over, som i pseudokoden.`,
        { cell, arrows: [up, back], sources: [up, back], vars: withValue });
      table[i][j] = value;
      if (b[i][j] === "↑") {
        add(12, `c[${i}, ${j}] = c[${i - 1}, ${j}] = ${above}`, `Vi tar verdien over, ${above}, og lagrer den i cellen (${i}, ${j}).`, { cell, arrows: [up], vars: withValue });
        add(13, `b[${i}, ${j}] = ↑`, "Pilen ↑ betyr at verdien kom fra cellen over. Vi lagrer den nå, fordi løsningen skal hentes ut senere.", { cell, arrows: [up], vars: withValue });
      } else {
        add(14, `c[${i}, ${j}] = c[${i}, ${j - 1}] = ${left}`, `Vi tar verdien til venstre, ${left}, og lagrer den i cellen (${i}, ${j}).`, { cell, arrows: [back], vars: withValue });
        add(15, `b[${i}, ${j}] = ←`, "Pilen ← betyr at verdien kom fra cellen til venstre.", { cell, arrows: [back], vars: withValue });
      }
    }
  }
  add(16, `Lengden er c[${m}, ${n}] = ${c[m][n]}`, `Den lengste felles delsekvensen har lengde ${c[m][n]}. Hvilke tegn den består av, finner vi ved å følge pilene b.`, { cell: { i: m, j: n }, vars: [["c", c[m][n]]] });
  return steps;
}
