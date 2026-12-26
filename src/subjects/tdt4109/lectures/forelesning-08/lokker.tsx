import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { KOLONNESUMMER } from "./oppgaver";

const M = "np.array([[3, 8, 1], [7, 2, 9]])";

// Tema 8.7: doble løkker over rutenett. Eksemplene bruker lister med lister, og virker likt for arrays.
export function TemaLokker() {
  return (
    <div className="itgk-tema">
      <p>Skal du innom alle rutene, trenger du to løkker: en for radene og en for kolonnene. Koden under virker både for en liste med lister og for en array.</p>
      <KodeMedUtskrift kode={PROGRAM.alle} />
      <p>Den ytre løkken velger en rad. Den indre går gjennom hele raden før den ytre går videre. Rutene besøkes altså i leseretning.</p>

      <h3>Ett svar per rad</h3>
      <p>Skal du ha summen av hver rad, må <code>s</code> starte på 0 for <i>hver</i> rad. Da må <code>s = 0</code> stå inne i den ytre løkken, men utenfor den indre:</p>
      <Runder kode={PROGRAM.radsummer} linje={3} variabler={["r", "s", "summer"]} />
      <Rutenett navn="m" uttrykk={M} valg={["m[0]", "m[1]"]} utenSvar />

      <h3>Ett svar per kolonne</h3>
      <p>Nå skal du holde kolonnen fast og gå nedover. Da bytter løkkene plass: kolonnene ytterst, radene innerst. <code>m[r][k]</code> skrives likt som før.</p>
      <Runder kode={PROGRAM.kolonnesummer} linje={3} variabler={["k", "s", "summer"]} />
      <Rutenett navn="m" uttrykk={M} valg={["m[:, 0]", "m[:, 1]", "m[:, 2]"]} utenSvar />
      <Tabell
        kolonner={["Du vil ha ett svar per", "Ytre løkke", "Indre løkke"]}
        rader={[["rad", <code>for r in range(len(m))</code>, <code>for k in range(len(m[0]))</code>], ["kolonne", <code>for k in range(len(m[0]))</code>, <code>for r in range(len(m))</code>]]}
      />

      <h3>Skriv selv</h3>
      <p>Her er kolonnene den ytre løkken. Summen skal nullstilles for hver kolonne.</p>
      <KodeOppgave oppgave={KOLONNESUMMER} />
      <h3>Bygg et nytt rutenett</h3>
      <p>Lag en tom rad i den ytre løkken, fyll den i den indre, og legg den ferdige raden til. Her er en gangetabell:</p>
      <KodeMedUtskrift kode={PROGRAM.gange} />
      <p>Det samme mønsteret legger sammen to rutenett. Funksjonen sjekker først at de har like mange rader og kolonner:</p>
      <KodeMedUtskrift kode={PROGRAM.adder} />
      <p>Med arrays er det én linje. Du må likevel kunne skrive løkkene selv.</p>
      <KodeMedUtskrift kode={PROGRAM.adderArray} />
      <VanligFeil>Å skrive <code>s = 0</code> eller <code>rad = []</code> over begge løkkene. Da blir tallene fra forrige rad med videre.</VanligFeil>
      <Husk>Det du vil ha ett svar per, står i den ytre løkken.</Husk>

      <ProvSelv svar={<>
        <Runder kode={PROGRAM.prov7} linje={4} variabler={["i", "a", "b"]} />
        <p><code>a</code> er summen av diagonalen fra øverst til venstre. <code>b</code> er summen av den andre diagonalen.</p>
      </>}>
        <p>Her er det bare én løkke. Hvilke ruter besøkes?</p>
        <Kode kode={PROGRAM.prov7} />
      </ProvSelv>
    </div>
  );
}
