import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { FILER, LES, PROGRAM } from "./eksempler";

// Tema 12.12: fra fil til ferdig program.
export function TemaProgram() {
  return (
    <div className="itgk-tema">
      <p>Hittil har dataene stått i koden. I virkeligheten ligger de i en fil, og i oppgavesettene er en av funksjonene ofte å lese den. Etterpå har du alle delene til et helt program.</p>

      <h3>Les utlånene</h3>
      <p><i>Skriv <code>les_utlaan(filnavn)</code>. Hver linje har navn, ting, fra og til, skilt med semikolon. Er tingen ikke levert, står det ingenting etter det siste semikolonet. Returner en liste på samme form som <code>utlaan</code>.</i></p>
      <pre className="itgk-fil">{FILER.lesFil["utlaan.txt"]}</pre>
      <p>Begynn med én linje, og se hva som må endres:</p>
      <Tabell
        kolonner={["Del av linjen", "Slik den er", "Slik den skal være"]}
        rader={[
          ["navn og ting", <code>"Omar"</code>, "uendret"],
          ["fra", <code>"4"</code>, <><code>4</code>, altså <code>int</code></>],
          ["til, når den er levert", <code>"5"</code>, <code>5</code>],
          ["til, når den mangler", <code>""</code>, <code>None</code>],
        ]}
      />
      <Kode kode={LES} />
      <KodeMedUtskrift kode={PROGRAM.lesFil} filer={FILER.lesFil} kjent={[LES]} />
      <p>«På samme form» betyr at typene også må stemme. Med <code>"3"</code> som tekst ville <code>kostnad</code> stoppet med TypeError, langt fra der feilen ble gjort.</p>

      <h3>Sett alt sammen</h3>
      <p>Programmet har tre deler: <b>les inn, regn ut, skriv ut</b>. Funksjonene i midten er dem du allerede har:</p>
      <KodeMedUtskrift kode={PROGRAM.helt} filer={FILER.helt} />
      <Kalltre kode={PROGRAM.helt} filer={FILER.helt} bareNavn tittel="Hovedprogrammet nederst kaller tre funksjoner. Bare den midterste regner." />

      <p>Dette er gevinsten av å dele opp. <code>kostnad</code> og <code>sum_per_person</code> vet ikke om dataene kom fra en fil, fra nettet eller sto i koden. Får foreningen et API en dag, er det bare innlesingen som må byttes ut.</p>

      <h3>Når programmet blir langt</h3>
      <p>Et prosjekt på noen hundre linjer er lettere å finne frem i når det er delt i flere filer. En fil med dine egne funksjoner importeres akkurat som <code>math</code>. Ligger <code>kostnad</code> i filen <code>priser.py</code>, skriver du dette i hovedprogrammet:</p>
      <Kode kode={"from priser import kostnad\n\nprint(kostnad(utstyr, utlaan[0]))"} />
      <p>Filene må ligge i samme mappe. Import kjører hele filen, så la <code>priser.py</code> bare inneholde funksjoner, og ingen utskrift.</p>
      <VanligFeil>Å lese filen på nytt inne i hver funksjon. Les én gang, og send dataene videre som argument.</VanligFeil>
      <Husk>Les inn. Regn ut. Skriv ut. Hold dem hver for seg.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov13} filer={FILER.prov13} />
        <p>Her skal du slå opp på tingen, så resultatet er en ordbok og ikke en liste.</p>
      </>}>
        <p>Skriv <code>les_utstyr(filnavn)</code>, som gir en ordbok på samme form som <code>utstyr</code>. Filen ser slik ut:</p>
        <pre className="itgk-fil">{FILER.prov13["utstyr.txt"]}</pre>
      </ProvSelv>
    </div>
  );
}
