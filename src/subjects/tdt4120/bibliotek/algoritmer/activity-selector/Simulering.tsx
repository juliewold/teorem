import { GreedyPlayer } from "../../gradighet/Avspiller";
import { EXAMPLE_ACTIVITIES } from "./eksempler";
import { Timeline } from "./Figur";
import { ACTIVITY_SELECTOR_CODE } from "./pseudokode";
import { activitySelectorSteps } from "./steg";

const STEPS = activitySelectorSteps(EXAMPLE_ACTIVITIES);
const HEIGHT = 326;

export function ActivitySelectorSimulation() {
  return (
    <GreedyPlayer
      title="Greedy-Activity-Selector: elleve aktiviteter (CLRS 15.1)"
      intro="Vi vil velge flest mulig aktiviteter som ikke overlapper. Aktivitetene er sortert etter sluttid. Den lilla streken viser sluttiden til siste valgte aktivitet (f[k])."
      codeTitle="Greedy-Activity-Selector"
      steps={STEPS}
      code={ACTIVITY_SELECTOR_CODE}
      meaning={{
        "A": "valgte aktiviteter så langt",
        "k": "siste valgte aktivitet",
        "m": "aktiviteten vi vurderer nå",
        "s[m]": "starttiden til aₘ",
        "f[k]": "sluttiden til aₖ (siste valgte)",
      }}
      figureHeight={HEIGHT}
      figure={step => <Timeline activities={EXAMPLE_ACTIVITIES} step={step} height={HEIGHT} />}
    />
  );
}
