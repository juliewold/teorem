import { useState, type ReactNode } from "react";
import { FigurInnUt } from "../forelesning-01/lec1-figurer";
import { FigurMaskintyper, IdeHierarki, IdeParallell } from "../forelesning-01/lec1-visuelt";
import { FigurVirtuellFysisk } from "../forelesning-11/lec11-visuelt";
import { brikkeStil, ROLLE_FOR } from "../shared/farger";
import { FL_BASE } from "../routes";
import { FigurAddBetydning, FigurDatamaskin, FigurKodeTilMaskin, FigurSamleband, FigurSjuTemaer } from "./figurer";

// «Forstå faget»: anbefalt innføring før forelesning 1. Den er ikke en nummerert forelesning, har ingen progresjon,
// og bruker bare lenker til de faktiske forelesningene. Adressen er …/forelesninger/forsta-faget.
export const FORSTA_FAGET_KEY = "forsta-faget";

// Figur først, deretter kort tekst. Termer forklares før de brukes første gang.

function Figur({ children }: { children: ReactNode }) {
  return <figure className="t4160-figur-wrap">{children}</figure>;
}

function Lenke({ til, children }: { til: string; children: ReactNode }) {
  return <a href={FL_BASE + "/" + til}>{children}</a>;
}

// Stegene i «add t3, t1, t2». Verdiene er de samme som i figuren, og forklaringen følger steget.
const ADD_STEG = [
  {
    tittel: "1. Hent instruksjonen",
    tekst: "PC inneholder adressen 0x00400010. Prosessoren henter instruksjonen der fra minnet. Tallet 0x00730E33 er add t3, t1, t2 skrevet i heksadesimal, der 0x viser at tallet er skrevet med 16-tallsystemet.",
  },
  {
    tittel: "2. Dekode",
    tekst: "Kontrollenheten leser opcode, som er operasjonskoden i de siste 7 bitene: 0110011. Den finner at det er add. Den ser også hvilke registre som skal brukes: t1, t2 og t3.",
  },
  {
    tittel: "3. Les registrene",
    tekst: "Verdiene i t1 og t2 leses: t1 = 5 og t2 = 3. Verdiene i registrene endres ikke.",
  },
  {
    tittel: "4. Utfør i ALU",
    tekst: "ALU-en legger sammen 5 og 3 og får 8.",
  },
  {
    tittel: "5. Skriv resultatet og gå videre",
    tekst: "8 skrives til t3, som var 0. Hver instruksjon er 4 byte, altså 32 bit, og en byte er 8 bit. PC øker derfor med 4, til 0x00400014, som er adressen til neste instruksjon.",
  },
];

// Trinnene i instruksjonen, med knapper for å gå frem og tilbake. Knappene står på fast plass.
function AddSteg() {
  const [steg, setSteg] = useState(0);
  const siste = ADD_STEG.length - 1;
  const aktiv = ADD_STEG[steg];
  return (
    <div className="t4160-sim">
      <div style={{ overflowX: "auto" }}>
        <FigurDatamaskin steg={steg} />
      </div>
      <div className="t4160-sim-knapper">
        <button type="button" className="navbtn" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>← Forrige</button>
        <span className="t4160-sim-merk">Steg {steg + 1}/{ADD_STEG.length}</span>
        <button type="button" className="navbtn next" onClick={() => setSteg(s => Math.min(siste, s + 1))} disabled={steg === siste}>Neste →</button>
        <button type="button" className="navbtn" onClick={() => setSteg(0)}>Nullstill</button>
      </div>
      <p className="t4160-sim-linje" aria-live="polite"><strong>{aktiv.tittel}.</strong> {aktiv.tekst}</p>
    </div>
  );
}

// Innholdet på siden. Det er bygget opp som én historie: hva faget er, hva maskinen består av, én instruksjon,
// hvordan kode blir til maskinkode, de sju temaene, og til slutt hvorfor de trengs.
export function ForstaFaget() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">
        Anbefalt før forelesning 1 hvis du ikke har sett datamaskiner før. Her ser du hele faget i ett bilde, med få
        begreper som forklares underveis.
      </p>

      <section>
        <h3>Hva handler faget om?</h3>
        <p>Faget handler om hvordan et program blir til noe maskinen faktisk gjør, og hvorfor det går raskt eller tregt.</p>
        <Figur><FigurInnUt /></Figur>
        <p>
          Et <span className="t4160-nokkel">program</span> er en liste med enkle steg, kalt <span className="t4160-nokkel">instruksjoner</span>.
          Prosessoren utfører dem ett og ett.
        </p>
      </section>

      <section>
        <h3>Hva består en datamaskin av?</h3>
        <p>
          <span className="t4160-nokkel">Prosessoren</span> (CPU) er brikken som utfører instruksjonene. Den har fire deler,
          og minnet ligger utenfor.
        </p>
        <Figur><FigurDatamaskin /></Figur>
        <ul className="t4160-legende">
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>Kontrollenhet</span> styrer hva de andre delene gjør i hvert steg.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>Registre</span> er små, raske lagre for tallene prosessoren jobber med nå.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.valg)}>ALU</span> er regnemaskinen. Den legger sammen, trekker fra og sammenligner.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.tilstand)}>PC</span> (programteller) lagrer adressen til neste instruksjon.</li>
          <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.minne)}>Minne</span> lagrer både program og data. Det er mye større og tregere enn registrene.</li>
        </ul>
      </section>

      <section>
        <h3>Én instruksjon, og tråden gjennom faget</h3>
        <p>
          Vi følger <code>add t3, t1, t2</code> gjennom hele forklaringen. <code>t1</code>, <code>t2</code> og <code>t3</code> er
          navn på registre. Instruksjonen legger sammen to tall og lagrer summen i et register.
        </p>

        <h4>Hva betyr den?</h4>
        <Figur><FigurAddBetydning /></Figur>
        <p><code>add</code> er operasjonen. <code>t1</code> og <code>t2</code> er kildene, og <code>t3</code> er målet.</p>

        <h4>Hvordan utfører prosessoren den?</h4>
        <p>Trykk på Neste for å gå gjennom de fem stegene. Det aktive steget er fremhevet i figuren.</p>
        <AddSteg />

        <h4>Hvordan kan den gå raskere?</h4>
        <p>
          Tiden for et program avhenger av tre ting: antall instruksjoner, hvor mange <span className="t4160-nokkel">klokkesykluser</span> hver
          instruksjon bruker, og hvor lang tid hver syklus tar. En klokkesyklus er én tikk i klokken, altså tiden prosessoren
          får til ett steg. Dette er <Lenke til="f2">forelesning 2</Lenke>.
        </p>
        <p>
          En måte å bli raskere på er å la flere instruksjoner være i gang samtidig, som på et samlebånd. Her tar hvert steg 1 ns
          (en milliarddels sekund).
        </p>
        <Figur><FigurSamleband /></Figur>
        <p>
          Samlebånd er punkt 5 i listen under. To andre måter å bli raskere på er raskere minne og flere prosessorer.
        </p>
      </section>

      <section>
        <h3>Fra kode til maskinvare</h3>
        <p>
          Programmerere skriver <span className="t4160-nokkel">høynivåkode</span>, for eksempel C. En <span className="t4160-nokkel">kompilator</span> oversetter den
          til <span className="t4160-nokkel">assembly</span>, der hver linje er én instruksjon. En <span className="t4160-nokkel">assembler</span> oversetter
          assembly til <span className="t4160-nokkel">maskinkode</span>, som er bitene maskinvaren leser. Ordet <code>add</code> er et kort navn på en
          instruksjon, kalt en mnemonic.
        </p>
        <Figur><FigurKodeTilMaskin /></Figur>
        <p>
          Hvert felt i maskinkoden har sin farge, som i figurene over. Opcode-feltet forteller at dette er <code>add</code>. De andre feltene
          sier hvilke registre som brukes.
        </p>
      </section>

      <section>
        <h3>De sju temaene, og hvordan de henger sammen</h3>
        <p>Faget er bygget opp rundt sju spørsmål. Hvert spørsmål bygger på det forrige.</p>
        <Figur><FigurSjuTemaer /></Figur>
        <ul>
          <li><strong>1 Ytelse.</strong> Vi må måle før vi kan gjøre noe raskere. <Lenke til="f2">Forelesning 2</Lenke></li>
          <li><strong>2 Instruksjoner.</strong> Instruksjonssettet er grensesnittet mellom program og maskin. <Lenke til="f2">Forelesning 2</Lenke> og <Lenke til="f3">forelesning 3</Lenke></li>
          <li><strong>3 Utførelse.</strong> En enkel prosessor gjør hele instruksjonen i én lang syklus. <Lenke til="f4">Forelesning 4</Lenke></li>
          <li><strong>4 Flere steg.</strong> Hvis instruksjonen deles i steg, blir hvert steg kortere. <Lenke til="f6">Forelesning 6</Lenke></li>
          <li><strong>5 Samlebånd.</strong> Flere instruksjoner er i gang samtidig. Det gir farer, altså situasjoner der instruksjonene må vente på hverandre. <Lenke til="f7">Forelesning 7</Lenke>, <Lenke til="f8">8</Lenke> og <Lenke til="f9">9</Lenke></li>
          <li><strong>6 Minne.</strong> Minnet er tregt, så vi trenger hurtigbuffer og virtuelt minne. <Lenke til="f9">Forelesning 9</Lenke>, <Lenke til="f10">10</Lenke> og <Lenke til="f11">11</Lenke></li>
          <li><strong>7 Flere kjerner.</strong> Flere kjerner og akseleratorer, for eksempel et grafikkort, kan jobbe samtidig. <Lenke til="f12">Forelesning 12</Lenke></li>
        </ul>
      </section>

      <section>
        <h3>Hvorfor trenger vi dette?</h3>
        <p>Fire idéer går igjen i faget. Hver har sin egen figur.</p>

        <article className="t4160-ide">
          <h4>Ulike maskiner</h4>
          <Figur><FigurMaskintyper /></Figur>
          <p>
            Et mobiltelefon må spare strøm, og et datasenter må gjøre mange oppgaver samtidig. Derfor finnes det ulike prosessorer,
            med ulike instruksjonssett og oppbygging. <Lenke til="f1">Forelesning 1</Lenke>
          </p>
        </article>

        <article className="t4160-ide">
          <h4>Hurtigbuffer (cache)</h4>
          <Figur><IdeHierarki /></Figur>
          <p>
            Hovedminnet er mye tregere enn prosessoren. En <span className="t4160-nokkel">hurtigbuffer</span> er et lite, raskt
            minne nær prosessoren. Den holder kopier av det programmet bruker mest. <Lenke til="f9">Forelesning 9</Lenke> og <Lenke til="f10">10</Lenke>
          </p>
        </article>

        <article className="t4160-ide">
          <h4>Virtuelt minne</h4>
          <Figur>
            <FigurVirtuellFysisk antallVirtuelle={8} rammer={4} kart={{ 0: 3, 2: 0, 3: 1, 5: 2 }} />
          </Figur>
          <p>
            <span className="t4160-nokkel">Virtuelt minne</span> betyr at et program bruker egne adresser. Operativsystemet
            oversetter dem til ekte plasser i minnet. <Lenke til="f11">Forelesning 11</Lenke>
          </p>
        </article>

        <article className="t4160-ide">
          <h4>Parallellitet</h4>
          <Figur><IdeParallell /></Figur>
          <p>
            Hvis oppgavene er uavhengige, kan flere kjerner gjøre dem samtidig. Det gir kortere tid, men sjelden like mye
            som antall kjerner. <Lenke til="f12">Forelesning 12</Lenke>
          </p>
        </article>
      </section>

      <section>
        <div className="t4160-husk">
          <div>Et program er instruksjoner i minnet</div>
          <div>Prosessoren henter, dekoder, leser, utfører og skriver</div>
          <div>Hvert tema gjør én del av dette raskere</div>
        </div>
        <p>
          <a className="navbtn next" href={FL_BASE + "/f1"}>Gå til forelesning 1 →</a>
        </p>
      </section>
    </div>
  );
}

// Siden med navigasjon øverst. Den står i samme format som forelesningene, men har ingen tema eller progresjon.
export function ForstaFagetSide() {
  return (
    <div>
      <div className="themebar">
        <nav className="lecture-nav" aria-label="Bla mellom forelesninger">
          <a className="navbtn lecture-step lecture-step-previous" href={FL_BASE}><span aria-hidden="true">←</span><span>Oversikt</span></a>
          <h2>Forstå faget</h2>
          <a className="navbtn lecture-step lecture-step-next" href={FL_BASE + "/f1"}><span>Forelesning 1</span><span aria-hidden="true">→</span></a>
        </nav>
      </div>
      <div className="lec-body">
        <ForstaFaget />
      </div>
    </div>
  );
}
