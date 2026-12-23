import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kalltre } from "../shared/kall";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { BESTE, DATA, KOSTNAD, PROGRAM, SUM } from "./eksempler";

// Tema 12.11: samle per person og finn den beste.
export function TemaBeste() {
  return (
    <div className="itgk-tema">
      <p>Mot slutten av settet kommer funksjonene som teller mest. De ser store ut, men består av mønstre du kjenner.</p>

      <Kode kode={DATA} />

      <h3>Sum per person</h3>
      <p><i>Skriv <code>sum_per_person(utstyr, utlaan)</code>, som returnerer en ordbok med hvor mye hver person skal betale til sammen. Personer som ikke har levert noe, skal være med og ha 0.</i></p>
      <p>«Per person» er grupper. Beløpet for ett utlån har du allerede. Kravet om 0 kommer gratis, fordi <code>kostnad</code> gir 0 når tingen ikke er levert:</p>
      <Kode kode={SUM} />
      <KodeMedUtskrift kode={PROGRAM.summer} kjent={[KOSTNAD, SUM, DATA]} />

      <h3>Beste kunde</h3>
      <p><i>Skriv <code>beste_kunde(utstyr, utlaan)</code>, som returnerer navnet på den som skal betale mest. Er flere like, returneres det første i alfabetet. Er det ingen utlån, returneres None.</i></p>
      <Kode kode={BESTE} />
      <KodeMedUtskrift kode={PROGRAM.beste} kjent={[KOSTNAD, SUM, BESTE, DATA]} />
      <p>Hvert krav har sin plass i koden:</p>
      <Tabell
        kolonner={["Kravet", "Koden"]}
        rader={[
          ["mest", <code>summer[navn] &gt; summer[best]</code>],
          ["det første i alfabetet ved likt", <><code>sorted(summer)</code> og <code>&gt;</code>, så den første beholder plassen</>],
          ["ingen utlån", <><code>best = None</code>, og løkken får null runder</>],
          ["alle har 0", <><code>best is None</code> slipper inn den første, selv om summen er 0</>],
        ]}
      />
      <Kalltre kode={PROGRAM.beste} bareNavn tittel="Tre korte funksjoner løser det som så ut som én stor." />

      <h3>Når flere kan vinne</h3>
      <p>Noen ganger skal <i>alle</i> de beste være med. Da må du vite hva det beste er, før du kan plukke ut:</p>
      <KodeMedUtskrift kode={PROGRAM.flereBeste} />
      <p>Den tomme ordboken må tas først, for <code>max</code> av ingenting gir ValueError.</p>

      <h3>De n beste</h3>
      <p>Da er det enklest å sortere og ta et utdrag. Nøkkelen er et tuppel: mest først, og så alfabetisk.</p>
      <KodeMedUtskrift kode={PROGRAM.deTo} />
      <VanligFeil>Å starte med <code>best = 0</code> når svaret er et navn. Med bare nuller i ordboken ville funksjonen returnert tallet 0.</VanligFeil>
      <Husk>Grupper først. Finn så den beste blant gruppene.</Husk>

      <ProvSelv svar={<>
        <Kode kode={PROGRAM.prov12.split("\n\n")[0]} />
        <KodeMedUtskrift kode={PROGRAM.prov12} kjent={[PROGRAM.prov12.split("\n\n")[0], DATA]} />
        <p>Først grupper med antall, og så best til nå.</p>
      </>}>
        <p>Skriv <code>mest_utlaant(utlaan)</code>, som returnerer tingen som er lånt ut flest ganger. Ved likt returneres den første i alfabetet, og None hvis listen er tom.</p>
      </ProvSelv>
    </div>
  );
}
