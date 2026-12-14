import { brikkeStil, ROLLE_FOR } from "../shared/farger";

// Figuren på oversiktssiden for forelesning 2. Den viser hvordan temaene henger sammen:
// binære tall (2.2) er grunnlaget for instruksjonene (2.1), antall instruksjoner og sykler bestemmer kjøretiden (1.3),
// og flere kjerner gir bare raskere kjøring for den delen som kan gjøres parallelt (1.4).
// Figuren er HTML og CSS, slik at den følger innholdsbredden og står under hverandre på smal skjerm.
export function FigurSammenhengF2() {
  return (
    <figure className="t4160-ov-figur" aria-label="Binære tall er grunnlaget. Instruksjoner gir antall instruksjoner, som sammen med CPI og klokketid gir kjøretiden. Flere kjerner gir bare raskere kjøring for den parallelle delen.">
      <div className="t4160-ov-grunn" style={brikkeStil(ROLLE_FOR.verdi)}>
        <strong>2.2 Binære tall</strong>
        <span>Alt i en instruksjon er bit. Eksempel: −5 = 1111 1011 med 8 bit.</span>
      </div>

      <div className="t4160-ov-bygger" aria-hidden="true">
        <span>bygger på</span>
        <i className="t4160-ov-pil t4160-ov-pil-ned" />
      </div>

      <div className="t4160-ov-flyt">
        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.instruksjon)}>
          <strong>2.1 Instruksjoner</strong>
          <code>add x5, x6, x7</code>
          <span>Programmet er en liste med instruksjoner.</span>
        </div>

        <div className="t4160-ov-steg" aria-hidden="true">
          <span>I = antall instruksjoner</span>
          <i className="t4160-ov-pil" />
        </div>

        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.tilstand)}>
          <strong>1.3 Kjøretid</strong>
          <code>T = I · CPI · P</code>
          <span>Kjøretiden avhenger av I, sykler per instruksjon (CPI) og tid per sykel (P).</span>
        </div>

        <div className="t4160-ov-steg" aria-hidden="true">
          <span>flere kjerner</span>
          <i className="t4160-ov-pil" />
        </div>

        <div className="t4160-ov-node" style={brikkeStil(ROLLE_FOR.valg)}>
          <strong>1.4 Parallelle kjerner</strong>
          <code>Amdahls lov</code>
          <span>Den delen som ikke kan gjøres parallelt, setter taket for hvor mye raskere det blir.</span>
        </div>
      </div>
    </figure>
  );
}
