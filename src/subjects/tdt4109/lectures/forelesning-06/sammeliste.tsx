import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Navnefigur } from "../shared/samlinger";
import { PROGRAM } from "./eksempler";

// Tema 6.6: to navn på samme liste, og kopier.
export function TemaSammeListe() {
  return (
    <div className="itgk-tema">
      <p>Vi legger til 3 i <code>b</code>. Hvorfor endrer <code>a</code> seg også?</p>
      <KodeMedUtskrift kode={PROGRAM.delt} />
      <p>Linje 2 lager ikke en ny liste. Den lager et nytt <b>navn</b> på den listen som finnes fra før. Det er bare én liste her:</p>
      <Navnefigur kode={PROGRAM.delt} linjer={[2, 3]} />
      <p>Streken til høyre for navnene betyr at begge viser til samme liste. Endrer du den gjennom det ene navnet, ser du endringen gjennom det andre. Tenk på to personer som deler et dokument: Det er samme dokument, uansett hvem som åpner det.</p>

      <h3>Lag en kopi</h3>
      <KodeMedUtskrift kode={PROGRAM.kopi} />
      <Navnefigur kode={PROGRAM.kopi} linjer={[2, 3]} />
      <p><code>a.copy()</code> lager en ny liste med samme innhold. Nå er det to lister, og de lever hver for seg. <code>a[:]</code>, <code>list(a)</code> og <code>sorted(a)</code> lager også nye lister.</p>

      <h3>Endre listen, eller flytt navnet?</h3>
      <p>Her får <code>b</code> en helt ny liste på linje 3:</p>
      <Navnefigur kode={PROGRAM.nyttInnhold} linjer={[2, 3, 4]} />
      <p><code>b = [9]</code> endrer ikke listen <code>b</code> viste til. Den flytter navnet <code>b</code> til en annen liste. <code>a</code> viser fortsatt til den gamle.</p>
      <Husk><code>b = …</code> flytter navnet. <code>b[0] = …</code>, <code>b.append(…)</code> og andre metoder endrer listen, og det merkes av alle navnene som deler den.</Husk>

      <h3><code>+=</code> og <code>+</code> er ikke det samme for lister</h3>
      <KodeMedUtskrift kode={PROGRAM.plussLik} />
      <KodeMedUtskrift kode={PROGRAM.plussNy} />
      <p>For tall er <code>b += 3</code> og <code>b = b + 3</code> like. For lister er de ulike: <code>b += [3]</code> legger til i den samme listen, slik <code>extend</code> gjør. <code>b + [3]</code> lager en ny liste, og så flyttes navnet <code>b</code> dit.</p>
      <Tabell
        kolonner={["Linje", "Hva skjer", "Merkes det i a?"]}
        rader={[
          [<code>b[0] = 7</code>, "endrer listen", "ja"],
          [<code>b.append(7)</code>, "endrer listen", "ja"],
          [<code>b += [7]</code>, "endrer listen", "ja"],
          [<code>b.sort()</code>, "endrer listen", "ja"],
          [<code>b = b + [7]</code>, "ny liste", "nei"],
          [<code>b = sorted(b)</code>, "ny liste", "nei"],
          [<code>b = []</code>, "ny liste", "nei"],
        ]}
      />
      <p>Tabellen gjelder når <code>b = a</code> er kjørt først.</p>

      <h3>Hvorfor merkes det ikke med tall?</h3>
      <KodeMedUtskrift kode={PROGRAM.tallDeles} />
      <p>Et tall kan ikke endres. <code>y += 1</code> må derfor alltid gi <code>y</code> en ny verdi, og <code>x</code> blir stående. Det samme gjelder tekst, sannhetsverdier og tupler.</p>
      <VanligFeil><code>b = a</code> er ikke en sikkerhetskopi. Skal du ta vare på listen slik den er nå, må du bruke <code>copy()</code> <i>før</i> du endrer den.</VanligFeil>

      <ProvSelv svar={<>
        <Navnefigur kode={PROGRAM.prov6} linjer={[3, 5, 6, 7]} />
        <p><code>c</code> er en kopi fra starten og deler ikke med noen. Etter linje 6 er <code>b</code> alene om den første listen.</p>
      </>}>
        <p>Hva skrives ut? Tegn navnene med piler til listene, og flytt pilene underveis.</p>
        <Kode kode={PROGRAM.prov6} />
      </ProvSelv>
    </div>
  );
}
