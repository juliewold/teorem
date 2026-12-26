import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Husk } from "../shared/innhold";
import { Flervalg, Forutsi } from "../shared/aktiv";
import { Feilgraf, Funksjonskall, Kjorflyt, Par } from "../shared/figurer";
import { endretLinjer } from "../shared/python";
import { Stegvis } from "../shared/kodesporing";
import { PROGRAM } from "./eksempler";

// Tema 1.1: hva som skjer når et program kjører. Variabler kommer først i tema 1.5.
export function TemaKjoring() {
  return (
    <div className="itgk-tema">
      <p>Et <b>program</b> er instruksjoner som datamaskinen skal utføre. Du skriver dem som <b>kode</b>. Det som leser og utfører koden, er <b>Python-tolken</b>. Det tolken viser, kalles <b>utskriften</b>.</p>
      <Kjorflyt kode={PROGRAM.hei} tolk="Leser koden og kaller print med argumentet «Hei!»" />

      <h3>Det minste programmet</h3>
      <p>Det minste nyttige programmet har én linje:</p>
      <Funksjonskall navn="print" argument={'"Hei!"'} />
      <p>Du kaller en <b>funksjon</b> ved å skrive navnet hennes og parenteser etter. Det som står inni parentesene, er <b>argumentene</b>.</p>
      <Husk>Uten parenteser kalles ingen funksjon. <code>print</code> alene gjør ingenting.</Husk>

      <h3>Python går ovenfra og ned</h3>
      <p>Når et program ikke har løkker eller valg, kjører Python linjene én etter én, fra toppen og nedover. Hver linje i eksempelet gjør ett kall til <code>print</code>, og hver linje kjøres én gang.</p>
      <Stegvis kode={PROGRAM.rekkefolge} />

      <h3>Tekst eller regning?</h3>
      <p><b>Anførselstegn</b> gjør innholdet til <b>tekst</b>. Uten dem regner Python ut uttrykket.</p>
      <Par deler={[
        { tittel: "Uten anførselstegn: Python regner ut", innhold: <KodeMedUtskrift kode={PROGRAM.regningUttrykk} /> },
        { tittel: "Med anførselstegn: Python viser teksten", innhold: <KodeMedUtskrift kode={PROGRAM.regningTekst} /> },
      ]} />

      <h3>Å regne ut er ikke å vise</h3>
      <p>Python regner ut <code>3 + 4</code> på linje 1, men svaret vises ikke. I Jupyter vises verdien av den siste linjen i en celle også uten <code>print</code>. I et vanlig program må du bruke <code>print</code>.</p>
      <KodeMedUtskrift kode={PROGRAM.utenPrint} side />

      <h3>Flere verdier og kommentarer</h3>
      <Par deler={[
        { tittel: "Komma skiller verdiene", innhold: <KodeMedUtskrift kode={PROGRAM.komma} side /> },
        { tittel: "# starter en kommentar", innhold: <KodeMedUtskrift kode={PROGRAM.kommentar} side /> },
      ]} />
      <p><code>print</code> setter ett mellomrom mellom verdiene. Python hopper over alt fra <code>#</code> og ut linjen.</p>

      <h3>Tre typer feil</h3>
      <p>Syntaksfeil oppdages før programmet starter. Kjørefeil oppdages når linjen kjøres. Logiske feil oppdager Python ikke: programmet kjører, men gjør ikke det du ville.</p>
      <Feilgraf rader={[
        { navn: "Syntaksfeil", kode: PROGRAM.feilSyntaks },
        { navn: "Kjørefeil", kode: PROGRAM.feilKjore },
        { navn: "Logisk feil", kode: PROGRAM.feilLogisk, galtLinje: 2 },
      ]} />

      <h3>Slik retter du feilen</h3>
      <h4>Syntaksfeil</h4>
      <Par deler={[
        { tittel: "Med feil", innhold: <KodeMedUtskrift kode={PROGRAM.feilSyntaks} endret={endretLinjer(PROGRAM.feilSyntaks, PROGRAM.rettSyntaks)} /> },
        { tittel: "Rettet", innhold: <KodeMedUtskrift kode={PROGRAM.rettSyntaks} endret={endretLinjer(PROGRAM.feilSyntaks, PROGRAM.rettSyntaks)} /> },
      ]} kompakt />
      <p>Parentesen på linje 2 er ikke lukket. Python leser hele programmet før det starter, så ingen linjer ble kjørt.</p>

      <h4>Kjørefeil</h4>
      <Par deler={[
        { tittel: "Med feil", innhold: <KodeMedUtskrift kode={PROGRAM.feilKjore} endret={endretLinjer(PROGRAM.feilKjore, PROGRAM.rettKjore)} /> },
        { tittel: "Rettet", innhold: <KodeMedUtskrift kode={PROGRAM.rettKjore} endret={endretLinjer(PROGRAM.feilKjore, PROGRAM.rettKjore)} /> },
      ]} kompakt />
      <p><code>Hei</code> uten anførselstegn er et navn, og Python finner ikke noe som heter sånn. Teksten må stå i anførselstegn. Linje 1 kjørte, og programmet stoppet på linje 2.</p>

      <h4>Logisk feil</h4>
      <Par deler={[
        { tittel: "Med feil", innhold: <KodeMedUtskrift kode={PROGRAM.feilLogisk} endret={endretLinjer(PROGRAM.feilLogisk, PROGRAM.rettLogisk)} /> },
        { tittel: "Rettet", innhold: <KodeMedUtskrift kode={PROGRAM.rettLogisk} endret={endretLinjer(PROGRAM.feilLogisk, PROGRAM.rettLogisk)} /> },
      ]} kompakt />
      <p>Programmet er gyldig, så Python kjører alt. Svaret er bare galt, fordi <code>*</code> er gangetegn og ikke pluss. Det finnes ingen feilmelding, så du må sjekke svaret selv.</p>
      <Husk>Ved syntaksfeil kjører ingenting. Ved kjørefeil kjører linjene frem til feilen. Ved logisk feil kjører alt, men svaret er galt.</Husk>

      <h3>Prøv selv</h3>
      <Forutsi
        sporsmal="1. Hva skrives ut?"
        kode={PROGRAM.prov1}
        valg={[
          { linjer: ["Start", "2 + 2", "4"], forklaring: <>Linje 2 står i anførselstegn, så den vises som den står. Linje 3 regnes ut til 4. Linje 4 starter med <code>#</code> og hoppes over.</> },
          { linjer: ["Start", "4"], forklaring: <>Linje 2 er tekst i anførselstegn, så den skrives ut som den står: <code>2 + 2</code>. Den blir ikke regnet ut til 4.</> },
          { linjer: ["Start", "2 + 2", "4", "Slutt"], forklaring: <>Linje 4 starter med <code>#</code>, så den er en kommentar. Den skrives ikke ut.</> },
          { linjer: ["Start", "2 + 2", "2 + 2"], forklaring: <>Linje 3 har ingen anførselstegn, så den regnes ut. Svaret er 4.</> },
        ]}
      />
      <Flervalg
        sporsmal="2. Hva skjer når programmet kjøres?"
        kode={<Kode kode={PROGRAM.stopp} feilLinje={2} />}
        valg={[
          { tekst: "Syntaksfeil på linje 2", riktig: false, forklaring: <>Linje 2 er gyldig Python. Python kan lese den, og det er først når linjen kjøres at det går galt.</> },
          { tekst: "Kjørefeil på linje 2, og «Slutt» skrives ikke ut", riktig: true, forklaring: <>Python kan lese linjen, men <code>8 / 0</code> kan ikke regnes ut. Programmet stopper på linje 2 med <code>ZeroDivisionError</code>, og linje 3 kjøres aldri.</> },
          { tekst: "Logisk feil, og programmet skriver ut «Slutt»", riktig: false, forklaring: <>Det kommer en feilmelding, så det er ikke en logisk feil. Programmet stopper før linje 3.</> },
          { tekst: "Ingen feil. Programmet skriver ut «Slutt»", riktig: false, forklaring: <>Det finnes en feilmelding, så programmet stopper. Linje 3 kjøres ikke.</> },
        ]}
      />

      <h3>Kort oppsummert</h3>
      <ul>
        <li>Et program er instruksjoner. Python-tolken leser og utfører dem.</li>
        <li><code>print("Hei!")</code> er et funksjonskall. <code>print</code> er funksjonen, og <code>"Hei!"</code> er argumentet.</li>
        <li>Tekst står i anførselstegn og vises som den står. Uten anførselstegn regner Python ut uttrykket, så <code>3 + 4</code> blir 7.</li>
        <li>Syntaksfeil stopper programmet før det starter. Kjørefeil stopper det der feilen skjer. Logiske feil gir ingen feilmelding.</li>
      </ul>
    </div>
  );
}
