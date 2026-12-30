import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";
import { Listerader } from "../shared/algoritmer";
import { Husk, ProvSelv, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 12.3: utvalgssortering og boblesortering.
export function TemaSorter() {
  return (
    <div className="itgk-tema">
      <p>Til vanlig skriver du <code>sorted(a)</code> eller <code>a.sort()</code>. Her lager vi sorteringen selv. Det er god trening i doble løkker og bytter, og slik kode kan du bli bedt om å lese.</p>

      <h3>Byggeklossen: bytt to plasser</h3>
      <KodeMedUtskrift kode={PROGRAM.bytt} />
      <p>Høyre side regnes ut først, så begge verdiene er hentet før noe endres. Gjør du det i to linjer, er den ene borte før du rekker å bruke den:</p>
      <KodeMedUtskrift kode={PROGRAM.byttFeil} />

      <h3>Finn den minste, og sett den først</h3>
      <p>Slik ville mange sortert en hånd med kort. Finn det minste og bytt det med det første. Finn så det minste av resten, og bytt det med nummer to. Dette heter <b>utvalgssortering</b>. De understrekede tallene byttet plass:</p>
      <Listerader kode={PROGRAM.utvalg} navn="tall" linje={7} rad="Runde" />
      <p>I runde 2 står det ingen strek. Den minste av resten sto allerede riktig. Etter runde <i>n</i> er de <i>n</i> første tallene ferdige.</p>
      <KodeMedUtskrift kode={PROGRAM.utvalg} />
      <p>Den indre løkken er «finn den minste», men den husker <i>plassen</i> og ikke verdien. Plassen trengs for å bytte. Den ytre stopper ett hakk før slutten, for når alle de andre er på plass, er den siste det også.</p>

      <h3>Bytt naboer som står feil</h3>
      <p><b>Boblesortering</b> sammenligner bare naboer. Står de feil vei, bytter de plass. Da «bobler» det største tallet til høyre:</p>
      <Listerader kode={PROGRAM.boble} navn="tall" linje={5} rad="Bytte" />
      <KodeMedUtskrift kode={PROGRAM.boble} />
      <p>Etter første gjennomgang står det største tallet sist. Derfor trekkes <code>runde</code> fra i den indre løkken. Uten <code>- 1</code> ville <code>tall[j + 1]</code> gått utenfor listen.</p>

      <h3>Begge endrer listen</h3>
      <p>Funksjonene bytter om i listen de får inn, og har ingen <code>return</code>. De virker altså som <code>a.sort()</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.giNone} />
      <LectureFold title="Er disse raske?" tag="Ikke pensum" ownTag>
        <p>Nei. Dobler du antall tall, blir det omtrent fire ganger så mange sammenligninger, for det er to løkker inni hverandre. Pythons egen sortering er mye raskere. I tema 12.8 ser du ideen bak en raskere metode.</p>
      </LectureFold>
      <VanligFeil><code>b = sorter(a)</code> når funksjonen endrer listen. Da er <code>b</code> None, og svaret ligger i <code>a</code>.</VanligFeil>
      <Husk><code>a[i], a[j] = a[j], a[i]</code> bytter to plasser.</Husk>

      <ProvSelv svar={<>
        <Listerader kode={PROGRAM.prov3} navn="a" linje={4} rad="Bytte" />
        <KodeMedUtskrift kode={PROGRAM.prov3} />
        <p>Det er bare én gjennomgang av boblesorteringen. Det største tallet kommer sist, men resten er ikke ferdig sortert.</p>
      </>}>
        <p>Her er det bare én løkke. Skriv opp listen etter hvert bytte. Blir den sortert?</p>
        <Kode kode={PROGRAM.prov3} />
      </ProvSelv>
    </div>
  );
}
