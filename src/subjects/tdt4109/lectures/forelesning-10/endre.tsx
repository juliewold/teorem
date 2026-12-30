import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Sporing, SporingSvar } from "../shared/kodesporing";
import { Navnefigur } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";

// Tema 10.2: sett inn, endre og fjern.
export function TemaEndre() {
  return (
    <div className="itgk-tema">
      <p>Den samme skrivemåten setter inn nye par og endrer gamle. Finnes nøkkelen, byttes verdien. Finnes den ikke, kommer det et nytt par:</p>
      <Sporing kode={PROGRAM.endre} />
      <p>Du trenger altså ikke <code>append</code>. En tom ordbok lager du med <code>{"{}"}</code> eller <code>dict()</code>.</p>
      <p><code>+=</code> må først lese den gamle verdien. Derfor virker den bare når nøkkelen finnes:</p>
      <KodeMedUtskrift kode={PROGRAM.endreMed} />

      <h3>Fjern et par</h3>
      <p><code>pop</code> fjerner paret og gir deg verdien. <code>del</code> fjerner det bare:</p>
      <KodeMedUtskrift kode={PROGRAM.slett} />
      <p>Med to verdier i parentesen får <code>pop</code> et svar å gi når nøkkelen ikke finnes:</p>
      <KodeMedUtskrift kode={PROGRAM.popMangler} />

      <h3>Hva kan være en nøkkel?</h3>
      <p>En nøkkel må være av en type som ikke kan endres: tekst, tall eller tuppel. En liste går ikke. Verdiene kan være hva som helst.</p>
      <KodeMedUtskrift kode={PROGRAM.ikkeNokkel} />
      <p>«Unhashable» er Pythons ord for at verdien ikke kan brukes som nøkkel. En tuppel er nyttig når nøkkelen har to deler, for eksempel rad og kolonne.</p>

      <h3>To navn på samme ordbok</h3>
      <p>Ordbøker kan endres, og oppfører seg som lister når du gir dem et nytt navn:</p>
      <KodeMedUtskrift kode={PROGRAM.toNavn} />
      <Navnefigur kode={PROGRAM.toNavn} linjer={[3, 4]} />
      <Tabell
        kolonner={["Du vil", "Skriv", "Når nøkkelen mangler"]}
        rader={[
          ["sette inn eller endre", <code>d["a"] = 1</code>, "paret lages"],
          ["øke", <code>d["a"] += 1</code>, "KeyError"],
          ["fjerne og få verdien", <code>d.pop("a")</code>, "KeyError"],
          ["fjerne hvis den finnes", <code>d.pop("a", None)</code>, "None"],
          ["bare fjerne", <code>del d["a"]</code>, "KeyError"],
          ["fjerne og få det paret som ble lagt til sist", <code>d.popitem()</code>, "KeyError hvis ordboken er tom"],
          ["tømme alt", <code>d.clear()</code>, "–"],
        ]}
      />
      <VanligFeil><code>d.append(…)</code> og <code>d.add(…)</code> finnes ikke for ordbøker.</VanligFeil>
      <Husk><code>d[nøkkel] = verdi</code> virker alltid. <code>d[nøkkel]</code> på høyre side krever at nøkkelen finnes.</Husk>

      <ProvSelv svar={<SporingSvar kode={PROGRAM.prov2} />}>
        <p>Skriv opp ordboken etter hver linje. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov2} />
      </ProvSelv>
    </div>
  );
}
