import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Husk, KunnskapsTag, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing } from "../shared/kodesporing";
import { Utregning } from "../shared/utregning";
import { Kjede, Svar } from "../shared/verdier";
import { PROGRAM } from "./eksempler";

const rad = (uttrykk: string, forklaring: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} />, forklaring];

// Tema 2.5: argument og returverdi, vist med funksjoner som finnes fra før.
export function TemaFerdige() {
  return (
    <div className="itgk-tema">
      <p>Du har brukt funksjoner som <code>int</code> og <code>round</code>. De virker alle på samme måte: Du sender noe inn, og får noe tilbake.</p>
      <Kjede start="'fjell'" funksjoner={["len"]} />
      <p>Det du sender inn, heter <b>argument</b>. Det du får tilbake, heter <b>returverdi</b>. Å bruke en funksjon heter å <b>kalle</b> den.</p>
      <KodeMedUtskrift kode={PROGRAM.ferdige} />
      <Tabell
        kolonner={["Kall", "Svar", "Hva den gjør"]}
        rader={[
          rad("len('snø')", "Teller tegnene i en tekst, også mellomrom"),
          rad("abs(-12)", "Avstanden til 0, altså uten minustegn"),
          rad("max(4, 19, 7)", "Den største verdien"),
          rad("min(4, 19, 7)", "Den minste verdien"),
          rad("round(8.764, 2)", "Runder av til to desimaler"),
        ]}
      />

      <h3>Kallet blir byttet ut med svaret</h3>
      <p>Et kall er et uttrykk. Python kjører funksjonen, setter returverdien der kallet sto, og regner videre:</p>
      <Utregning uttrykk="10 + len('is') * 3" />
      <p>Derfor kan du lagre svaret, regne med det, eller sende det til en ny funksjon:</p>
      <Sporing kode={PROGRAM.svarBrukes} />
      <p>Når et kall står inni et annet, blir det innerste ferdig først:</p>
      <Utregning uttrykk="round(abs(-7.86), 1)" />

      <h3>Hvor mange argumenter, og i hvilken rekkefølge?</h3>
      <p>Noen funksjoner kan kalles på flere måter. Med ett argument gir <code>round</code> et heltall. Med to argumenter sier det andre hvor mange desimaler du vil ha:</p>
      <KodeMedUtskrift kode={PROGRAM.round12} />
      <p>Rekkefølgen har betydning. Funksjonen vet ikke hva du mente, bare hva som kom først:</p>
      <KodeMedUtskrift kode={PROGRAM.rekkefolgeArg} />
      <p>Typen må også passe. <code>len</code> teller tegn, og et tall har ingen tegn før du gjør det om til tekst:</p>
      <KodeMedUtskrift kode={PROGRAM.lenTall} />
      <KodeMedUtskrift kode={PROGRAM.lenRiktig} />

      <h3>Hent flere funksjoner med <code>import</code></h3>
      <p>Bare de vanligste funksjonene er klare fra start. Resten ligger i <b>moduler</b>. En modul er en fil med ferdig kode. <code>math</code> har funksjoner og tall fra matematikken:</p>
      <KodeMedUtskrift kode={PROGRAM.importMath} />
      <p><code>math.sqrt</code> betyr «<code>sqrt</code> fra modulen <code>math</code>». <code>math.pi</code> er en verdi, ikke en funksjon. Derfor har den ingen parenteser. Uten import kjenner ikke Python navnet:</p>
      <KodeMedUtskrift kode={PROGRAM.utenImport} />
      <p>Du kan også hente ut bare de navnene du trenger. Da skriver du dem uten <code>math.</code> foran:</p>
      <KodeMedUtskrift kode={PROGRAM.fraMath} />
      <p>Skriv importene øverst i programmet. Da er de klare før noen linje trenger dem, og leseren ser hva programmet bygger på.</p>

      <h3>Rund alltid opp, eller alltid ned</h3>
      <p>50 elever skal fordeles på biler med 12 plasser. 50 / 12 er litt over 4, og <code>round</code> ville gitt 4 biler. Da står to elever igjen. <code>math.ceil</code> runder alltid opp, og <code>math.floor</code> alltid ned:</p>
      <KodeMedUtskrift kode={PROGRAM.floorCeil} />
      <Husk>Argumentene går inn, returverdien kommer ut og tar plassen til kallet.</Husk>
      <VanligFeil>Glemmer du parentesene, blir funksjonen ikke kalt. <code>print(len)</code> viser informasjon om selve funksjonen, ikke en lengde.</VanligFeil>

      <ProvSelv svar={<>
        <Sporing kode={PROGRAM.prov5} />
        <p><code>math.sqrt</code> gir 10.0, som er float. <code>round</code> med ett argument gir int, så det vises som 10. <code>"a" * 8</code> har 8 tegn.</p>
      </>}>
        <p>Hva skrives ut? Finn også typen til <code>c</code>.</p>
        <Kode kode={PROGRAM.prov5} />
      </ProvSelv>
      <LectureFold title="Hva må jeg huske?">
        <p><KunnskapsTag type="maa" /> <code>print</code>, <code>input</code>, <code>int</code>, <code>float</code>, <code>str</code>, <code>len</code>, <code>round</code>, <code>abs</code>, <code>min</code> og <code>max</code>, og hvordan du importerer en modul.</p>
        <p><KunnskapsTag type="slaa" /> Hva hver funksjon i en modul heter, og hvilke argumenter den tar. På eksamen får du et ark med funksjoner.</p>
      </LectureFold>
      <LectureFold title="Kort navn på en modul" tag="Kan slå opp" ownTag>
        <p><code>import numpy as np</code> gir modulen <code>numpy</code> kortnavnet <code>np</code>. Etterpå skriver du <code>np.sqrt</code>. Du møter dette i forelesning 8.</p>
      </LectureFold>
    </div>
  );
}
