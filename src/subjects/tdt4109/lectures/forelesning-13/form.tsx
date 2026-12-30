import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { NP_RESIZE, PROGRAM } from "./eksempler";

// Tema 13.5: reshape, np.resize, tolist og transponering.
export function TemaForm() {
  return (
    <div className="itgk-tema">
      <p>Seks tall kan stå på én rad, eller i to rader med tre. <code>reshape</code> gir de samme tallene i en ny form:</p>
      <KodeMedUtskrift kode={PROGRAM.reshape} />
      <p>Tallene fylles inn rad for rad. <code>a</code> har fortsatt formen sin, for <code>reshape</code> gir svaret tilbake.</p>
      <p>Alle plassene må fylles. To rader med fire krever åtte tall:</p>
      <KodeMedUtskrift kode={PROGRAM.reshapeFeil} />
      <p><code>reshape</code> lager et nytt array-objekt, men det deler tallene med <code>a</code>. Endrer du et tall i <code>b</code>, endres også <code>a</code>:</p>
      <KodeMedUtskrift kode={PROGRAM.reshapeDeler} />

      <h3><code>np.resize</code> lager en ny array</h3>
      <p><code>np.resize</code> er en funksjon. Den lager en ny array og gjentar tallene fra starten når det mangler. Her blir første utskrift <code>[[0 1 2 3] [4 5 0 1]]</code>, mens <code>a</code> er uendret:</p>
      <Kode kode={NP_RESIZE} />
      <Tabell
        kolonner={["", <code>a.reshape(2, 3)</code>, <code>np.resize(a, (2, 3))</code>]}
        rader={[
          ["Gir tilbake", "ny array med ny form", "ny array med ny form"],
          ["Endrer a", "nei", "nei"],
          ["For få tall", "ValueError", "gjentar tallene"],
          ["For mange tall", "ValueError", "kutter resten"],
        ]}
      />

      <h3>Fra array til liste</h3>
      <KodeMedUtskrift kode={PROGRAM.tolist} />
      <p><code>tolist()</code> gjør om alle nivåene. <code>list(m)</code> gjør bare om det ytterste, så radene er fortsatt arrays. Etter <code>list(m)</code> må du skrive <code>[1][0]</code>, for listen selv kjenner ikke <code>[1, 0]</code>.</p>

      <h3>Bytt rader og kolonner</h3>
      <p><code>m.T</code> gjør rader om til kolonner. Det heter å transponere. <code>np.transpose(m)</code> gir det samme.</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />
      <Rutenett navn="m" uttrykk="np.array([[1, 2, 3], [4, 5, 6]])" valg={["m[0]"]} utenSvar />
      <Rutenett navn="m" uttrykk="np.array([[1, 4], [2, 5], [3, 6]])" valg={["m[:, 0]"]} utenSvar />
      <p>Raden øverst er blitt kolonnen til venstre. Formen går fra (2, 3) til (3, 2).</p>
      <Husk><code>reshape</code> og <code>np.resize</code> gir en ny array. Ingen av dem endrer <code>a</code>.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov10} />}>
        <p>Endrer noen av linjene <code>a</code>? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10} />
      </ProvSelv>

      <h3>Formen til et rutenett</h3>
      <p><code>shape</code> er en egenskap, ikke en metode, så det skal ikke være parenteser etter. Den gir (rader, kolonner):</p>
      <KodeMedUtskrift kode={PROGRAM.formShape} />
      <p>I en liste med lister finner du samme størrelse med <code>len(m)</code> og <code>len(m[0])</code>. Med en array får du det samme i én tuppel.</p>
    </div>
  );
}
