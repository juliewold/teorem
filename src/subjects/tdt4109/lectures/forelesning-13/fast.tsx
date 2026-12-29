import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { PROGRAM } from "./eksempler";

// Tema 13.4: fast størrelse og fast type.
export function TemaFast() {
  return (
    <div className="itgk-tema">
      <p>En liste kan vokse. En array har den lengden og den typen den ble laget med. <code>append</code> finnes derfor ikke:</p>
      <KodeMedUtskrift kode={PROGRAM.ingenAppend} />
      <p><code>np.append</code> finnes, men den lager en <i>ny</i> array. Den gamle er uendret:</p>
      <KodeMedUtskrift kode={PROGRAM.npAppend} />

      <h3>Typen ligger fast</h3>
      <p>Du kan bytte ut et element. Men er arrayen laget av heltall, blir også det nye elementet et heltall:</p>
      <KodeMedUtskrift kode={PROGRAM.avkortet} />
      <p>Desimalene forsvinner uten noen feilmelding. Skal arrayen tåle desimaltall, må minst ett av tallene være <code>float</code> fra starten:</p>
      <KodeMedUtskrift kode={PROGRAM.forstFloat} />

      <h3>Samle i en liste, regn i en array</h3>
      <p>Vet du ikke hvor mange tall det blir, samler du dem i en liste og gjør den om til slutt:</p>
      <KodeMedUtskrift kode={PROGRAM.byggListe} />
      <p><code>list(a)</code> og <code>a.tolist()</code> går den andre veien, fra array til liste.</p>

      <h3>En array kan ikke være betingelsen i en if</h3>
      <p><code>a &gt; 2</code> gir ett svar per element. <code>if</code> trenger ett svar til sammen:</p>
      <KodeMedUtskrift kode={PROGRAM.ifArray} />
      <p>Bestem deg for hva du mener. Er det nok at ett element er større enn 2, skriver du <code>if np.max(a) &gt; 2:</code>. Må alle være det, skriver du <code>if np.min(a) &gt; 2:</code>.</p>
      <Tabell
        kolonner={["Du vil", "Liste", "Array"]}
        rader={[
          ["legge til bakerst", <code>a.append(4)</code>, <code>a = np.append(a, 4)</code>],
          ["bytte ut", <code>a[0] = 9</code>, <code>a[0] = 9</code>],
          ["fjerne", <><code>a.pop()</code>, <code>del a[0]</code></>, <>ta et utdrag: <code>a[1:]</code></>],
          ["finne lengden", <code>len(a)</code>, <code>len(a)</code>],
        ]}
      />
      <VanligFeil><code>np.append(a, 4)</code> alene på en linje gjør ingenting synlig. Ta vare på svaret: <code>a = np.append(a, 4)</code>.</VanligFeil>
      <Husk>Lengden og typen bestemmes når arrayen lages.</Husk>

      <ProvSelv svar={<>
        <KodeMedUtskrift kode={PROGRAM.prov4} />
        <p>Etter linje 5 viser <code>b</code> til en ny array. Endringen i linje 6 merkes bare i <code>a</code>, og 0.9 blir kuttet til 0.</p>
      </>}>
        <p>To navn og to feller. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
    </div>
  );
}
