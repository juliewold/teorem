import { Tabell } from "../shared/innhold";
import { Svar } from "../shared/verdier";

const rad = (uttrykk: string, regel: string) => [<code>{uttrykk}</code>, <Svar uttrykk={uttrykk} utenType />, regel];

export function OppsummeringF9() {
  return (
    <div className="itgk-tema">
      <h3>Reglene du må kunne</h3>
      <ul>
        <li>En ordbok går fra nøkkel til verdi. Hver nøkkel finnes bare én gang.</li>
        <li><code>d[k] = v</code> setter inn eller endrer. <code>d[k]</code> gir KeyError når nøkkelen mangler.</li>
        <li><code>d.get(k, 0)</code> gir 0 når nøkkelen mangler.</li>
        <li>Telle: <code>d[k] = d.get(k, 0) + 1</code>. Gruppere: lag en tom liste første gang, og bruk <code>append</code>.</li>
        <li><code>for k in d</code> gir nøklene. <code>for k, v in d.items()</code> gir begge deler.</li>
        <li>Elementene i en mengde og nøklene i en ordbok kan ikke være lister. En tuppel går fint.</li>
        <li>En mengde har ingen like verdier og ingen plassnumre.</li>
        <li>JSON er tekst. <code>loads</code> og <code>dumps</code> gjelder tekst, <code>load</code> og <code>dump</code> gjelder filer.</li>
        <li>I JSON er nøkler alltid tekst, og tupler blir til lister.</li>
        <li>I nøstede data går hvert par klammer ett nivå inn.</li>
      </ul>

      <h3>Fellene</h3>
      <Tabell
        kolonner={["Uttrykk", "Svar", "Regel"]}
        rader={[
          rad("2 in {1: 2}", "in leter blant nøklene"),
          rad("{1: 2}[2]", "2 er en verdi, ikke en nøkkel"),
          rad("{1: 2}.get(2)", "None når nøkkelen mangler"),
          rad("{1: 'a', 1: 'b'}", "Den siste gjelder"),
          rad("{(1, 2): 'x'}[(1, 2)]", "En tuppel kan være nøkkel"),
          rad("{[1, 2]: 'x'}", "En liste kan ikke være nøkkel"),
          rad("len({})", "En tom ordbok"),
          rad("{1, 2, 3} - {2}", "Det som bare er i den første"),
          rad("{1, 2, 3} & {2, 9}", "Det som er i begge"),
          rad("{1, 2}.add(3)", "Endrer mengden og gir None"),
          rad("sorted({3, 1, 2})", "Gir en liste"),
          rad("json.dumps({1: True})", "Nøkkelen blir tekst, og True blir true"),
          rad("json.loads('[1, null]')", "null blir None"),
          rad("json.dumps([1, 2])[0]", "Det første tegnet i teksten"),
          rad("json.loads(json.dumps((1, 2)))", "Tuppelen kommer tilbake som liste"),
        ]}
      />

      <h3>Er du klar for forelesning 10?</h3>
      <p>Du er klar når du kan gjøre dette uten hjelp:</p>
      <ul>
        <li>Telle hvor mange ganger hvert ord finnes i en tekst.</li>
        <li>Gruppere en liste med par i en ordbok med lister.</li>
        <li>Slå opp i en ordbok som ligger inni en liste inni en ordbok.</li>
        <li>Lese en JSON-fil, endre en verdi og skrive filen tilbake.</li>
      </ul>
    </div>
  );
}
