import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, VanligFeil } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Runder } from "../shared/lokker";
import { PROGRAM } from "./eksempler";
import { LEGG_SAMMEN } from "./oppgaver";

// Tema 6.10: funksjoner som bruker hverandre.
export function TemaSamarbeid() {
  return (
    <div className="itgk-tema">
      <p>En funksjon du har skrevet, kan brukes som byggekloss i den neste. Ofte ber en oppgave om en funksjon i del a, og i del b skal du bruke den.</p>

      <h3>Byggeklossen: største felles faktor</h3>
      <p>Hva er det største tallet som går opp i både 48 og 36? Euklids metode er over to tusen år gammel. Bytt ut paret (a, b) med (b, resten av a delt på b), til resten er 0:</p>
      <Runder kode={PROGRAM.sffKall} linje={2} variabler={["a", "b", "rest"]} />
      <p>Hvorfor virker det? Et tall som går opp i både 48 og 36, går også opp i resten 12. Paret (36, 12) har derfor de samme felles faktorene, men tallene er mindre. Når <code>b</code> er 0, er <code>a</code> svaret, her 12.</p>

      <h3>Bruk den til å forkorte en brøk</h3>
      <KodeMedUtskrift kode={PROGRAM.forkort} />
      <p><code>forkort</code> er bare to linjer, fordi <code>sff</code> gjør det vanskelige arbeidet. Når du leser <code>sff(teller, nevner)</code>, trenger du ikke tenke på løkken inni. Du trenger bare å vite hva funksjonen får inn, og hva den gir tilbake.</p>
      <p>Slik følger du et kall gjennom to funksjoner:</p>
      <Sporing kode={PROGRAM.rektangel} />
      <p>Den ytterste funksjonen venter til de innerste er ferdige. Svarene kommer ut i motsatt rekkefølge av kallene: først <code>areal</code>, så <code>maling</code>, og til slutt <code>kostnad</code>.</p>

      <h3>En funksjon som svarer ja eller nei</h3>
      <p>Funksjoner som returnerer <code>True</code> eller <code>False</code>, passer rett inn i en betingelse:</p>
      <KodeMedUtskrift kode={PROGRAM.neste} />
      <p>Linje 11 kan nesten leses høyt: «så lenge kandidaten ikke er et primtall». Skriv ikke <code>== False</code>. <code>not</code> er nok.</p>
      <Husk>Er en funksjon gitt i oppgaven, eller har du skrevet den i del a, så kall den. Ikke skriv koden på nytt.</Husk>
      <VanligFeil>Skriv parentesene når du kaller. <code>if er_primtall:</code> spør om selve funksjonen er «sann», og det er den alltid. Python sier ikke fra.</VanligFeil>

      <h3>Skriv selv</h3>
      <p>Funksjonen forkort er gitt, og du skal bruke den. Skriv legg_sammen selv, og la testene sjekke svaret.</p>
      <KodeOppgave oppgave={LEGG_SAMMEN} />
    </div>
  );
}
