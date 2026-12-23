import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Runder } from "../shared/lokker";
import { DATA, KOSTNAD, LEDIG, PROGRAM, UTE } from "./eksempler";

// Tema 12.10: funksjoner som slår opp, regner og teller.
export function TemaRegn() {
  return (
    <div className="itgk-tema">
      <p>De første funksjonene i et slikt sett er korte. De slår opp noe, regner eller teller. Ta dem med ro, for de senere funksjonene bygger på dem. Dataene er de samme hele veien:</p>
      <Kode kode={DATA} />

      <h3>Hva koster et utlån?</h3>
      <p><i>Skriv <code>kostnad(utstyr, laan)</code>, der <code>laan</code> er ett utlån. Returner prisen. Både første og siste dag skal betales. Er tingen ikke levert, returneres 0.</i></p>
      <p>Prøv for hånd med telt fra dag 3 til dag 5. Det er dagene 3, 4 og 5, altså tre dager. Men 5 − 3 er 2, så det må legges til én.</p>
      <Kode kode={KOSTNAD} />
      <KodeMedUtskrift kode={PROGRAM.kostnad} kjent={[KOSTNAD, DATA]} />
      <p>Det spesielle står først. Når <code>til</code> er None, går det ikke an å regne med den. Etter linje 3 vet vi at begge er tall. Primusen ble levert samme dag og koster én dag.</p>

      <h3>Hvor mange er ute?</h3>
      <p><i>Skriv <code>ute(utlaan, ting)</code>, som returnerer hvor mange av tingen som er lånt ut akkurat nå.</i></p>
      <p>«Hvor mange» er tell. «Akkurat nå» må oversettes til dataene: <code>til</code> er None.</p>
      <Kode kode={UTE} />
      <Runder kode={PROGRAM.uteSpor} linje={14} variabler={["hva", "til", "antall"]} utenKode />

      <h3>Er det noen ledige?</h3>
      <p><i>Skriv <code>er_ledig(utstyr, utlaan, ting)</code>, som returnerer True hvis minst én er ledig. Finnes ikke tingen i <code>utstyr</code>, returneres False.</i></p>
      <p>Noe er ledig når færre er ute enn foreningen eier. Hvor mange som er ute, har du allerede en funksjon for:</p>
      <Kode kode={LEDIG} />
      <KodeMedUtskrift kode={PROGRAM.ledig} kjent={[UTE, LEDIG, DATA]} />
      <p>Ukjente ting tas først, ellers ville <code>utstyr[ting]</code> gitt KeyError. Den siste linjen trenger ingen <code>if</code>, for sammenligningen <i>er</i> True eller False.</p>
      <VanligFeil>Å skrive tellingen på nytt inne i <code>er_ledig</code>. Det tar tid, og det gir en ny sjanse til å gjøre feil. Bruk funksjonen fra forrige oppgave.</VanligFeil>
      <Husk>Spør ved hver oppgave: Hvilken av de forrige funksjonene kan jeg bruke?</Husk>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.prov10.split("\n\n")[1]} />
        <p>Med dataene over blir svaret <code>{"{'telt': 1, 'primus': 5}"}</code>. Kajakken er ute, og har 0 ledige. <code>er_ledig</code> kan ikke brukes alene her, for vi trenger antallet.</p>
      </>}>
        <p>Skriv <code>ledig_utstyr(utstyr, utlaan)</code>, som returnerer en ordbok med antall ledige av hver ting. Ting uten ledige skal ikke være med.</p>
      </ProvSelv>
    </div>
  );
}
