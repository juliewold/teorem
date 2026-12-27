import { Rutenett } from "../shared/arrays";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { NP_RESIZE, PROGRAM } from "./eksempler";

// Tema 8.10: reshape, resize, tolist og transponering.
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

      <h3>resize endrer arrayen selv</h3>
      <p>Navnet ligner, men metoden gjør noe annet. <code>resize</code> endrer arrayen og gir <code>None</code>. Mangler det tall, fyller den på med nuller:</p>
      <KodeMedUtskrift kode={PROGRAM.resize} />
      <p>Er det for mange tall, blir resten kuttet:</p>
      <KodeMedUtskrift kode={PROGRAM.resizeMindre} />
      <p><code>np.resize</code> er en funksjon, ikke en metode. Den lager en ny array og gjentar tallene fra starten når det mangler. Her blir første utskrift <code>[[0 1 2 3] [4 5 0 1]]</code>, mens <code>a</code> er uendret:</p>
      <Kode kode={NP_RESIZE} />
      <Tabell
        kolonner={["", <code>a.reshape(2, 3)</code>, <code>a.resize((2, 3))</code>, <code>np.resize(a, (2, 3))</code>]}
        rader={[
          ["Gir tilbake", "ny array med ny form", "None", "ny array med ny form"],
          ["Endrer a", "nei", "ja", "nei"],
          ["For få tall", "ValueError", "fyller på med 0", "gjentar tallene"],
          ["For mange tall", "ValueError", "kutter resten", "kutter resten"],
        ]}
      />
      <VanligFeil><code>a = a.resize((2, 3))</code> gjør <code>a</code> til <code>None</code>. Det er samme felle som <code>liste = liste.sort()</code>.</VanligFeil>
      <p><code>a.resize()</code> endrer <code>a</code> bare når ingen andre navn peker på arrayen. Beholder du <code>b = a</code> eller et utdrag <code>b = a.reshape(…)</code>, gir <code>a.resize()</code> <code>ValueError</code>. Da bruker du <code>np.resize</code>, som lager en ny array og lar <code>a</code> være.</p>
      <p>Versjonen av Python spiller inn. Med Python 3.14.2 og NumPy 2.5.5 gir <code>a.resize()</code> <code>ValueError</code> selv når ingen andre navn peker på <code>a</code>. Med Python 3.13.7 og samme NumPy gir eksemplene utskriften som vist. <code>np.resize</code> virker i begge.</p>

      <h3>Fra array til liste</h3>
      <KodeMedUtskrift kode={PROGRAM.tolist} />
      <p><code>tolist()</code> gjør om alle nivåene. <code>list(m)</code> gjør bare om det ytterste, så radene er fortsatt arrays. Etter <code>list(m)</code> må du skrive <code>[1][0]</code>, for listen selv kjenner ikke <code>[1, 0]</code>.</p>

      <h3>Bytt rader og kolonner</h3>
      <p><code>m.T</code> gjør rader om til kolonner. Det heter å transponere. <code>np.transpose(m)</code> gir det samme.</p>
      <KodeMedUtskrift kode={PROGRAM.snu} />
      <Rutenett navn="m" uttrykk="np.array([[1, 2, 3], [4, 5, 6]])" valg={["m[0]"]} utenSvar />
      <Rutenett navn="m" uttrykk="np.array([[1, 4], [2, 5], [3, 6]])" valg={["m[:, 0]"]} utenSvar />
      <p>Raden øverst er blitt kolonnen til venstre. Formen går fra (2, 3) til (3, 2).</p>
      <Husk><code>reshape</code> gir en ny form av de samme tallene. <code>a.resize</code> endrer <code>a</code>. <code>np.resize</code> gir en ny array.</Husk>

      <ProvSelv svar={<KodeMedUtskrift kode={PROGRAM.prov10} />}>
        <p>Hvilken av metodene endrer <code>a</code>? Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov10} />
      </ProvSelv>
    </div>
  );
}
