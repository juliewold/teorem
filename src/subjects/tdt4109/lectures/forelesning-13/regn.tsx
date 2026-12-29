import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Elementvis } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Utregning } from "../shared/utregning";
import { Svar } from "../shared/verdier";
import { NP_AKSE, PROGRAM } from "./eksempler";
import { ANTALL_OVER } from "./oppgaver";

// Tema 13.3: regning på hele arrays.
export function TemaRegn() {
  return (
    <div className="itgk-tema">
      <p>Regner du med to arrays, møtes elementene som står på samme plass. Med ett enkelt tall brukes tallet på alle elementene:</p>
      <Elementvis med="pris = np.array([20, 35, 50])" ledd={["pris", "10"]} op="+" />
      <p>Med pris og antall i hver sin array får du summen av handlekurven uten en løkke:</p>
      <KodeMedUtskrift kode={PROGRAM.toArrays} />
      <Elementvis med="pris = np.array([20, 35, 50]); antall = np.array([3, 0, 2])" ledd={["pris", "antall"]} op="*" />

      <h3>En formel virker på alle tallene</h3>
      <KodeMedUtskrift kode={PROGRAM.formler} />
      <Utregning uttrykk="np.array([-10, 0, 20]) * 9 / 5 + 32" />
      <p>Python regner formelen steg for steg, og hvert steg gir en ny array.</p>
      <p>Derfor virker også dine egne funksjoner på arrays, så lenge de bare regner. Den samme funksjonen kan ta ett tall eller tusen. Det bruker du når du skal tegne grafer.</p>
      <KodeMedUtskrift kode={PROGRAM.egenFunksjon} />

      <h3>Funksjoner i NumPy</h3>
      <p>Noen funksjoner gir ett tall for hele arrayen. Andre regner på hvert element og gir en ny array:</p>
      <KodeMedUtskrift kode={PROGRAM.sammendrag} />
      <Tabell
        kolonner={["Ett tall for hele arrayen", "Ett svar per element"]}
        rader={[
          [<><code>np.sum</code>, <code>np.prod</code></>, <><code>np.sqrt</code>, <code>np.abs</code></>],
          [<><code>np.max</code>, <code>np.min</code></>, <><code>np.sin</code>, <code>np.cos</code></>],
          [<code>np.mean</code>, <><code>np.exp</code>, <code>np.log</code></>],
        ]}
      />
      <p>Bruk utgavene fra <code>np</code>. De i <code>math</code> tar bare ett tall om gangen:</p>
      <KodeMedUtskrift kode={PROGRAM.mathFeil} />

      <h3>Akse: rader eller kolonner</h3>
      <p>I en tabell kan du velge hvilken vei NumPy skal regne med <code>axis</code>. <code>axis=0</code> går nedover gjennom radene, og gir én verdi per kolonne. <code>axis=1</code> går bortover, og gir én verdi per rad. Uten <code>axis</code> regnes alle tallene under ett:</p>
      <Kode kode={NP_AKSE} />
      <p>Utskriften er 21, <code>[5 7 9]</code>, <code>[6 15]</code>, en tabell med tre rader, og en tabell med to rader og fire kolonner.</p>
      <p>Det samme brukes med <code>np.append</code>. <code>axis=0</code> legger til en rad, og <code>axis=1</code> legger til en kolonne. Begge må ha like mange dimensjoner, og radene eller kolonnene må passe.</p>
      <VanligFeil>Når du bruker <code>axis=1</code> på en tabell med to rader, må nye kolonner ha to rader. En kolonne med tre verdier gir feil.</VanligFeil>

      <h3>Sammenligning gir sant eller usant for hvert element</h3>
      <KodeMedUtskrift kode={PROGRAM.sammenlign} />
      <p><code>True</code> teller som 1, så summen er antallet som er større enn 5. Setter du sammenligningen inn som indeks, får du bare elementene der svaret er sant.</p>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          [<code>t - 1</code>, <Svar uttrykk="t - 1" med="t = np.array([4, 9, 1, 6])" utenType />, "Tallet brukes på alle"],
          [<code>t ** 2</code>, <Svar uttrykk="t ** 2" med="t = np.array([4, 9, 1, 6])" utenType />, "Hvert element opphøyd i 2"],
          [<code>t / 2</code>, <Svar uttrykk="t / 2" med="t = np.array([4, 9, 1, 6])" utenType />, "Deling gir float"],
          [<code>t % 2 == 0</code>, <Svar uttrykk="t % 2 == 0" med="t = np.array([4, 9, 1, 6])" utenType />, "Er tallet et partall?"],
          [<code>np.max(t) - np.min(t)</code>, <Svar uttrykk="np.max(t) - np.min(t)" med="t = np.array([4, 9, 1, 6])" utenType />, "To tall trukket fra hverandre"],
        ]}
      />

      <h3>Lengdene må passe</h3>
      <KodeMedUtskrift kode={PROGRAM.ulikLengde} />
      <p>«Could not be broadcast» betyr at NumPy ikke klarte å pare elementene. Tre tall kan ikke møte to.</p>
      <VanligFeil>Å skrive en løkke for å gange alle elementene i en array. <code>a * 3</code> gjør jobben.</VanligFeil>
      <Husk>Array med array: plass for plass. Array med tall: tallet på alle.</Husk>

      <h3>Skriv selv</h3>
      <p>Skriv en funksjon som sammenligner hele arrayen med et tall, og teller svarene. Ingen løkke trengs.</p>
      <KodeOppgave oppgave={ANTALL_OVER} />
      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov3} />}>
        <p>Regn ut <code>y</code> for hånd først. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
    </div>
  );
}
