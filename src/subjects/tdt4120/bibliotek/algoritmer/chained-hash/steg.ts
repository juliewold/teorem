import { cellsOf, type Cell, type DataStructureStep, type StepText } from "../../datastrukturer/steg";

/** `chains` has the list in every bucket. `x` is the index of the node we compare with, in the chain of `bucket`. */
export type HashStep = DataStructureStep & { chains: readonly (readonly Cell[])[]; bucket?: number; x?: number };

/** Puts the keys in a table with m buckets and h(k) = k mod m, and then searches for one of them. */
export function chainedHashSteps(m: number, keys: readonly number[], wanted: number) {
  const steps: HashStep[] = [], chains = Array.from({ length: m }, (): number[] => []);
  let comparisons = 0, collisions = 0;
  const add = ({ k, inserted, marked, ...step }: StepText & Pick<HashStep, "bucket" | "x"> & { k?: number; inserted?: number; marked?: Cell["kind"] }) => steps.push({
    ...step, chains: chains.map((chain, b) => cellsOf(chain, b === step.bucket ? { [step.x ?? 0]: marked } : {})),
    vars: [["k", k ?? null, "k"], ["h(k)", step.bucket ?? null, "pointer"], ["x", inserted ?? null, "key"]],
    counters: [["Nøkler", chains.flat().length], ["Kollisjoner", collisions], ["Sammenligninger", comparisons]],
  });

  const insert = (k: number) => {
    const bucket = k % m, chain = chains[bucket], base = { line: "I1", bucket };
    add({ ...base, k, inserted: k, heading: `h(k) = k mod ${m} = [[vptr:${bucket}]]`,
      text: `${k} mod ${m} = ${bucket}, så ${k} hører til bøtte ${bucket}.${chain.length ? ` Bøtte ${bucket} har allerede ${chain[0]}, så dette er en kollisjon.` : ""}` });
    if (chain.length) collisions++;
    chain.unshift(k);
    add({ ...base, k, inserted: k, marked: "key", heading: `LIST-PREPEND(T[${bucket}], x)`, text: `[[sqkey:${k}]] settes først i kjeden. De eldre nodene flyttes ett hakk ned.` });
    add({ ...base, heading: "Ferdig", text: `${k} er lagt inn i bøtte ${bucket}.` });
  };
  const search = (k: number) => {
    const bucket = k % m, base = { line: "S1", bucket, k };
    add({ ...base, heading: `LIST-SEARCH(T[${bucket}], ${k})`, text: `Vi går til bøtte ${bucket} og søker i kjeden der.` });
    for (const [x, key] of chains[bucket].entries()) {
      comparisons++;
      const found = key === k;
      add({ ...base, x, marked: found ? "key" : undefined, answer: found ? "Nei" : "Ja", heading: "x.key ≠ k?",
        text: found ? `${key} er ${k}. Vi har funnet nøkkelen.` : `${key} er ikke ${k}. Vi går videre i kjeden.` });
      if (found) return;
    }
    add({ ...base, heading: "return NIL", text: `${k} finnes ikke i kjeden.` });
  };

  add({ heading: `Hashtabell med ${m} bøtter`, text: `Hver bøtte T[i] peker på en kjede. h(k) = k mod ${m} velger bøtte.` });
  keys.forEach(insert);
  search(wanted);
  return steps;
}
