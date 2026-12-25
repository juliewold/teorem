// Forelesning 8: hva som går galt når andre DFS starter på node 8, som har minst f, i stedet for den med størst f.
// Node 8 har ingen utgående kanter i G, så den kan ikke nå de andre. Men i Gᵀ når den alt.
import { FOUR_COMPONENTS } from "../../bibliotek/algoritmer/strongly-connected-components/eksempler";
import { SccPlayer } from "../../bibliotek/algoritmer/strongly-connected-components/Simulering";
import { firstSearch, secondSearch } from "../../bibliotek/algoritmer/strongly-connected-components/steg";
import { node, value } from "../../bibliotek/graftraversering/steg";

function wrongStartSteps(start: string) {
  const { order: right, f } = firstSearch(FOUR_COMPONENTS);
  const order = [start, ...right.filter(x => x !== start)];
  const search = secondSearch(FOUR_COMPONENTS, {
    order, f, phase: { n: 4, total: 5, name: `Feil start: ${start} først` },
    root: u => ({
      heading: `Nytt DFS-tre: ${value("u", u)} er hvit`,
      text: `${value("u", u)} velges først, selv om den har minst [[f:f]] (${value("f", f[u])}). Treet går til alle hvite noder det kan nå i ${node("Gᵀ")}. Vi vet ikke ennå om det er én komponent.`,
    }),
    skipText: `Den er svart, altså med i treet fra ${start}. Den startes ikke på nytt.`,
    treeDone: (u, members) => ({
      line: ["S4"], heading: `Treet med rot ${value("u", u)} er ferdig, men det er ikke én komponent`,
      text: `Nodene i treet er alle svarte: ${members.map(node).join(" ")}. Hver av dem kan nå ${node(start)} i ${node("G")}. Men ${node(start)} har ingen utgående kanter i ${node("G")}, så den kan ikke nå de andre. Treet er ikke én komponent.`,
    }),
  });
  search.push({ line: ["S3"], heading: `Feil start: DFS(${node("Gᵀ")}) begynner i ${value("u", start)}`, text: `Vi bytter ut den første noden i listen. ${value("u", start)} har minst [[f:f]], så den skulle vært sist.` });
  search.initialize();
  search.search(order);
  search.push({ line: ["S4"], heading: `Feil svar: ${value("list", 1)} tre i stedet for fire`, text: `Vi fikk én komponent med alle nodene. Men ${node(start)} kan ikke nå de andre i ${node("G")}, så svaret er feil.` }, {}, { final: true });
  return search.steps;
}
const STEPS = wrongStartSteps("8");

export function SimSCCFeil() {
  return <SccPlayer title="Hva går galt om vi starter på 8?" steps={STEPS} />;
}
