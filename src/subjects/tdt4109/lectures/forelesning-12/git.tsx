import { Gitvei, Grener } from "../shared/git";
import { Husk, KunnskapsTag, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";

// Tema 12.15: versjonskontroll med Git. Pensum og øvingsarbeid, og av og til spørsmål på eksamen.
export function TemaGit() {
  return (
    <div className="itgk-tema">
      <p>Du har kanskje hatt en mappe med <code>oppgave.py</code>, <code>oppgave_ny.py</code> og <code>oppgave_ny_ferdig2.py</code>. <b>Git</b> løser det problemet. Filen har ett navn, og Git husker de tidligere utgavene. <KunnskapsTag type="grunn" /></p>
      <p>En mappe som Git følger med på, kalles et <b>repo</b>. Kommandoene skrives i terminalen, ikke i Python, og du må stå i mappen.</p>

      <h3>Fra endring til historikk</h3>
      <p>Git lagrer ikke av seg selv. Du velger først hvilke endringer som skal være med, og så lagrer du dem som én <b>commit</b>. En commit er et bilde av hele prosjektet, med en kort melding om hva du gjorde:</p>
      <pre className="itgk-fil">{`git status
git add spill.py
git commit -m "Tell poeng riktig ved uavgjort"`}</pre>
      <p><code>status</code> viser hva som er endret og valgt. <code>git add .</code> velger alle endringene i mappen du står i. Uten <code>-m</code> åpner Git et eget vindu og venter på meldingen.</p>
      <Gitvei />
      <p>Hvorfor to steg? Kanskje har du rettet en feil og begynt på noe nytt samtidig. Da kan du velge bare rettelsen, og historikken blir lett å lese. <code>git log --oneline</code> viser den med én linje per commit.</p>
      <VanligFeil>Å tro at <code>commit</code> deler arbeidet med andre. Den lagrer bare på din egen maskin. De andre ser det først etter <code>git push</code>.</VanligFeil>

      <h3>Få tak i et repo</h3>
      <Tabell
        kolonner={["Du vil", "Kommando"]}
        rader={[
          ["laste ned et repo som finnes, første gang", <code>git clone adresse</code>],
          ["hente det som er nytt siden sist", <code>git pull</code>],
          ["gjøre din egen mappe til et repo", <code>git init</code>],
          ["sende dine commits til GitHub", <code>git push</code>],
        ]}
      />

      <h3>Arbeid hver for dere</h3>
      <p>Jobber to på samme prosjekt, kan de lage hver sin <b>gren</b>. Den heter branch på engelsk. En gren er en egen rekke med commits. Hovedgrenen heter vanligvis <code>main</code>:</p>
      <Grener />
      <pre className="itgk-fil">{`git checkout -b rapport
git add rapport.py
git commit -m "Skriv ut rapporten"
git checkout main
git merge rapport`}</pre>
      <p>Den første linjen lager grenen og flytter deg dit. <code>checkout</code> uten <code>-b</code> bytter til en gren som finnes. <code>merge</code> henter endringene fra <code>rapport</code> inn i grenen du <i>står på</i>. Derfor må du bytte til <code>main</code> først.</p>
      <p>I en gruppe sender du heller grenen til GitHub med <code>git push origin rapport</code> og åpner en <b>pull request</b> på nettsiden. Det er et spørsmål til de andre: «Kan dette slås sammen?» De kan lese endringene og kommentere før svaret er ja.</p>

      <h3>Når to har endret samme linje</h3>
      <p>Da kan ikke Git vite hvem som har rett. Du får en <b>merge conflict</b>, og begge utgavene står i filen:</p>
      <pre className="itgk-fil">{`<<<<<<< HEAD
pris = 80
=======
pris = 95
>>>>>>> rapport`}</pre>
      <p>Øverst står linjen fra grenen du står på, og nederst den fra <code>rapport</code>. Bestem hva som er riktig, slett de tre linjene med tegn, og lagre med <code>add</code> og <code>commit</code> som vanlig. En konflikt er ikke en feil. Den er et valg du må ta.</p>

      <h3>Filer som ikke skal med</h3>
      <p>Passord og filer som lages automatisk, skal ikke ligge i historikken. Skriv navnene i en fil som heter <code>.gitignore</code>, så ser Git bort fra dem:</p>
      <pre className="itgk-fil">{`passord.txt
__pycache__/
*.log`}</pre>
      <p>Stjernen betyr «hva som helst», så alle filer som slutter på <code>.log</code> blir utelatt.</p>
      <Husk><code>add</code> velger, <code>commit</code> lagrer hos deg, <code>push</code> deler, <code>pull</code> henter.</Husk>

      <ProvSelv svar={<>
        <p>1: <code>git commit -m "…"</code>. Filen er allerede valgt. 2: <code>git add kart.py</code>. 3: <code>git push</code>, for commiten ligger bare på Omars maskin. 4: <code>git init</code>. 5: Liv står på <code>main</code>, og skriver <code>git merge meny</code>.</p>
      </>}>
        <p>Hvilken kommando mangler?</p>
        <ol>
          <li>Du har skrevet <code>git add quiz.py</code>. Nå skal endringen inn i historikken.</li>
          <li><code>git status</code> sier at <code>kart.py</code> er endret, men ikke valgt. Den skal være med i neste commit.</li>
          <li>Omar har laget en commit, men Ida finner den ikke på GitHub.</li>
          <li>Du har en vanlig mappe med kode og vil begynne å bruke Git i den.</li>
          <li>Liv står på <code>main</code> og vil ha med arbeidet fra grenen <code>meny</code>.</li>
        </ol>
      </ProvSelv>
      <p className="itgk-merk">Korte spørsmål av denne typen var med på eksamen i 2023 og 2024. Situasjonene er våre egne.</p>
    </div>
  );
}
