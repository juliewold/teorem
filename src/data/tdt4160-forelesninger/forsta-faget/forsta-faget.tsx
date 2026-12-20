import { useState, type CSSProperties, type ReactNode } from "react";
import { brikkeStil, ROLLE_FOR, type Rolle } from "../shared/farger";
import { FL_BASE, SUBJECT_HREF } from "../routes";
import "./forsta-faget.css";
import {
  FigurAddBetydning,
  FigurAkselerator,
  FigurAlu,
  FigurArkitekturTid,
  FigurCache,
  FigurDatamaskin,
  FigurFarer,
  FigurInstrFormat,
  FigurIsaArkitektur,
  FigurKodeTilMaskin,
  FigurKontrollDatasti,
  FigurMaskinTyper,
  FigurNivaer,
  FigurVirtuell,
  FigurYtelse,
} from "./figurer";

// «Forstå faget»: anbefalt innføring før forelesning 1. Den er ikke en nummerert forelesning, har ingen progresjon,
// og bruker bare lenker til de faktiske forelesningene. Adressen er …/forelesninger/forsta-faget.
export const FORSTA_FAGET_KEY = "forsta-faget";

function Figur({ children }: { children: ReactNode }) {
  return <figure className="t4160-figur-wrap forsta-figur">{children}</figure>;
}

function Lenke({ til, children }: { til: string; children: ReactNode }) {
  return <a href={FL_BASE + "/" + til}>{children}</a>;
}

// Fem steg i samlebåndet. Stegene er de samme som i figuren, og verdiene er de samme som i resten av kapitlet.
const STEG: Array<{
  kort: string;
  tittel: string;
  tekst: string;
  verdier: Array<{ tekst: string; rolle: Rolle }>;
}> = [
  {
    kort: "IF",
    tittel: "Hent instruksjonen (IF)",
    tekst: "PC inneholder adressen 0x00400010. Prosessoren henter instruksjonen fra minnet. Verdien 0x00730E33 er maskinkoden for add t3, t1, t2.",
    verdier: [
      { tekst: "PC = 0x00400010", rolle: ROLLE_FOR.tilstand },
      { tekst: "instruksjon = 0x00730E33", rolle: ROLLE_FOR.instruksjon },
    ],
  },
  {
    kort: "ID",
    tittel: "Dekode og les registre (ID)",
    tekst: "Opcode 0110011 viser at dette er R-format. funct3 = 000 og funct7 = 0000000 viser at det er add. En sub har en annen funct7, så opcode alene er ikke nok. Registrene t1 og t2 leses.",
    verdier: [
      { tekst: "opcode = 0110011", rolle: ROLLE_FOR.instruksjon },
      { tekst: "funct3 = 000", rolle: ROLLE_FOR.valg },
      { tekst: "funct7 = 0000000", rolle: ROLLE_FOR.valg },
      { tekst: "t1 = 5", rolle: ROLLE_FOR.kilde },
      { tekst: "t2 = 3", rolle: ROLLE_FOR.kilde2 },
    ],
  },
  {
    kort: "EX",
    tittel: "Utfør i ALU (EX)",
    tekst: "ALU-en legger sammen 5 og 3 og får 8. Funct3 har valgt addisjon, så ALU-en gjør det som kontrollenheten har bestemt.",
    verdier: [{ tekst: "5 + 3 = 8", rolle: ROLLE_FOR.valg }],
  },
  {
    kort: "MEM",
    tittel: "Minnetilgang (MEM)",
    tekst: "add bruker ikke minnet, så steget gjør ingenting her. Steget er med fordi lw og sw leser eller skriver minne i samme steg.",
    verdier: [{ tekst: "ikke brukt for add", rolle: ROLLE_FOR.minne }],
  },
  {
    kort: "WB",
    tittel: "Skriv resultatet (WB)",
    tekst: "8 skrives til t3. PC øker med 4, fra 0x00400010 til 0x00400014, fordi hver instruksjon er 32 bit, altså 4 byte.",
    verdier: [
      { tekst: "t3 = 8", rolle: ROLLE_FOR.mål },
      { tekst: "PC = 0x00400014", rolle: ROLLE_FOR.tilstand },
    ],
  },
];

// Stegene i «add t3, t1, t2». Samme oppsett som F4 og F6: figuren til venstre, forklaring og verdier til høyre.
// Knappene står over figuren på fast plass, og hele figuren og forklaringen er synlig samtidig.
function DatastiSteg() {
  const [steg, setSteg] = useState(0);
  const siste = STEG.length - 1;
  const aktiv = STEG[steg];
  return (
    <div className="t4160-sim t4160-datasti forsta-datasti">
      <div className="t4160-datasti-hoved">
        <div className="t4160-datasti-venstre">
          <div className="t4160-datasti-kontroll" role="group" aria-label="Styr simuleringen">
            <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige</button>
            <button type="button" className="t4160-knapp is-primær" onClick={() => setSteg(s => Math.min(siste, s + 1))} disabled={steg === siste}>Neste</button>
            <button type="button" className="t4160-knapp" onClick={() => setSteg(0)}>Nullstill</button>
            <span className="t4160-datasti-steg-nr" aria-live="polite">Steg {steg + 1} av {STEG.length}</span>
          </div>

          <ol className="t4160-datasti-trinn" aria-label="Hvor i instruksjonen vi er">
            {STEG.map((s, n) => (
              <li key={s.kort}>
                <button
                  type="button"
                  className={`t4160-datasti-trinn-knapp${n === steg ? " is-aktiv" : n < steg ? " is-ferdig" : ""}`}
                  aria-current={n === steg ? "step" : undefined}
                  onClick={() => setSteg(n)}
                >
                  <span className="t4160-datasti-trinn-nr">{n + 1}</span>{s.kort}
                </button>
              </li>
            ))}
          </ol>

          <div className="t4160-datasti-figur">
            <FigurDatamaskin steg={steg} />
          </div>
        </div>

        <div className="t4160-datasti-hoyre">
          <section className="t4160-datasti-kort t4160-datasti-steg" aria-label={`Steg ${steg + 1}: ${aktiv.tittel}`}>
            <strong>{aktiv.tittel}</strong>
            <p>{aktiv.tekst}</p>
            <div className="t4160-datasti-verdier">
              {aktiv.verdier.map(v => (
                <span key={v.tekst} className="t4160-chip" style={brikkeStil(v.rolle)}>{v.tekst}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// De sju hovedtemaene. Hvert tema har en egen farge, og lenkene til forelesningene står i teksten.
const TEMAER: Array<{
  nr: number;
  tittel: string;
  farge: string;
  laerer: string;
  hvorfor: string;
  sammenheng: ReactNode;
  figur: ReactNode;
}> = [
  {
    nr: 1,
    tittel: "Ytelse: hvor lang tid tar programmet?",
    farge: "#2563eb",
    laerer: "Tiden er antall instruksjoner, ganger antall klokkesykluser per instruksjon, ganger tiden per syklus. Ytelse må måles med tid, ikke med én av faktorene alene.",
    hvorfor: "Før vi gjør noe raskere, må vi vite hva som faktisk tar tid.",
    sammenheng: <>Hvert av de andre temaene endrer ett av de tre leddene. Samlebånd gir færre sykluser per instruksjon, og flersyklus gir kortere sykluser. <Lenke til="f1">Forelesning 1</Lenke> og <Lenke til="f2">forelesning 2</Lenke>.</>,
    figur: <FigurYtelse />,
  },
  {
    nr: 2,
    tittel: "Instruksjonssettet: hva maskinen kan",
    farge: "#7c3aed",
    laerer: "Hver instruksjon er 32 bit delt i felt. R-format har funct7, rs2, rs1, funct3, rd og opcode. I-format har et tall i stedet for funct7 og rs2.",
    hvorfor: "Instruksjonssettet er grensen mellom program og maskin. Det bestemmer hva maskinvaren må kunne.",
    sammenheng: <>Feltene bestemmer hvilke registre og tall instruksjonen kan bruke, og det former datastien i tema 3. <Lenke til="f2">Forelesning 2</Lenke> og <Lenke til="f3">forelesning 3</Lenke>.</>,
    figur: <FigurInstrFormat />,
  },
  {
    nr: 3,
    tittel: "Utførelse: hvordan én instruksjon kjøres",
    farge: "#0f766e",
    laerer: "Kontrollenheten sender signaler, registrene leses, og ALU-en regner. Resultatet skrives tilbake til et register.",
    hvorfor: "Hver del av maskinvaren må vite hva den skal gjøre i hvert steg.",
    sammenheng: <>ALU-en er regnedelen i datastien. Funct3 velger operasjonen. <Lenke til="f4">Forelesning 4</Lenke> og <Lenke til="f5">forelesning 5</Lenke> (ALU og aritmetikk).</>,
    figur: <FigurAlu />,
  },
  {
    nr: 4,
    tittel: "Flere steg: kortere sykluser",
    farge: "#b45309",
    laerer: "Instruksjonen kan deles i steg. Kontrollenheten sender ulike signaler i hvert steg, og hvert steg kan få en kortere syklus.",
    hvorfor: "En enkeltsyklus-prosessor må ha en lang klokke, fordi den tregeste instruksjonen bestemmer lengden for alle.",
    sammenheng: <>Flersyklus er mellomsteget mellom enkeltsyklus og samlebånd. Samlebånd bruker de samme stegene, men lar dem overlappe. <Lenke til="f6">Forelesning 6</Lenke>.</>,
    figur: <FigurKontrollDatasti />,
  },
  {
    nr: 5,
    tittel: "Samlebånd: mange instruksjoner i gang",
    farge: "#be185d",
    laerer: "Stegene IF, ID, EX, MEM og WB kjører samtidig for ulike instruksjoner. Samlebånd gir flere ferdige instruksjoner per tidsenhet, men én instruksjon blir ikke raskere.",
    hvorfor: "Med samlebånd blir hele prosessoren brukt bedre, og programmet blir ferdig tidligere.",
    sammenheng: <>En fare er når en instruksjon trenger resultatet fra en annen som ikke er ferdig. Da må den vente, som i figuren. <Lenke til="f7">Forelesning 7</Lenke> og <Lenke til="f8">forelesning 8</Lenke>.</>,
    figur: <FigurFarer />,
  },
  {
    nr: 6,
    tittel: "Minne: rask tilgang til data og kode",
    farge: "#4d7c0f",
    laerer: "Hurtigbuffer holder kopier av det som brukes mest. Virtuelt minne gir hvert program sine egne adresser.",
    hvorfor: "Minnet er mye tregere enn prosessoren. Uten hurtigbuffer måtte prosessoren ofte vente på minnet.",
    sammenheng: <>Virtuelt minne bruker maskinvare til å oversette adresser. Sidetabellen styres av operativsystemet, og det gir isolasjon og beskyttelse. <Lenke til="f9">Forelesning 9</Lenke>, <Lenke til="f10">10</Lenke> og <Lenke til="f11">11</Lenke>.</>,
    figur: <FigurCache />,
  },
  {
    nr: 7,
    tittel: "Flere kjerner og akseleratorer",
    farge: "#dc2626",
    laerer: "Flere kjerner kan kjøre ulike oppgaver samtidig. En akselerator, for eksempel et grafikkort, gjør mange like operasjoner parallelt.",
    hvorfor: "Én kjerne kan bare bli så rask. Parallellitet gir mer ytelse, men bare for oppgaver som kan deles.",
    sammenheng: <>Oppgavene må være uavhengige, og da blir også minnet og koordineringen mellom kjernene viktig. <Lenke til="f12">Forelesning 12</Lenke>.</>,
    figur: <FigurAkselerator />,
  },
];

function Tema({ nr, tittel, farge, laerer, hvorfor, sammenheng, figur }: (typeof TEMAER)[number]) {
  return (
    <section className="forsta-tema" style={{ "--tema": farge } as CSSProperties}>
      <div className="forsta-tema-tekst">
        <h4><span className="forsta-tema-nr">{nr}</span>{tittel}</h4>
        <dl>
          <dt>Hva lærer vi?</dt>
          <dd>{laerer}</dd>
          <dt>Hvorfor trenger vi det?</dt>
          <dd>{hvorfor}</dd>
          <dt>Sammenheng med resten av faget</dt>
          <dd>{sammenheng}</dd>
        </dl>
      </div>
      <figure className="forsta-tema-figur">{figur}</figure>
    </section>
  );
}

// Innholdet på siden, i rekkefølgen 1–7. Hver del bygger på den forrige.
export function ForstaFaget() {
  return (
    <div className="t4160-tema forsta-faget">
      <p className="t4160-ingress">
        Anbefalt før forelesning 1. Du trenger ingen forkunnskaper. Her ser du hele faget i ett bilde før detaljene.
        Begreper forklares der de dukker opp.
      </p>

      <section>
        <h3>1. Hva handler faget egentlig om?</h3>
        <div className="forsta-to-kol">
          <div>
            <p>
              Faget handler om hvordan et program blir til det maskinen faktisk gjør, og hvorfor det går raskt eller tregt.
              Programmet er skrevet som kode, og den må oversettes til instruksjoner som maskinvaren kan utføre.
            </p>
          </div>
          <Figur><FigurNivaer /></Figur>
        </div>
      </section>

      <section>
        <h3>2. Hva består en datamaskin av?</h3>
        <div className="forsta-to-kol">
          <div>
            <p>
              <span className="t4160-nokkel">Prosessoren</span> (CPU) er brikken som utfører instruksjonene. Minnet ligger utenfor og lagrer
              både program og data.
            </p>
            <ul className="t4160-legende">
              <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>Kontrollenhet</span> styrer hva de andre delene gjør.</li>
              <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>Registre</span> er små, raske lagre for tallene som brukes nå.</li>
              <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.valg)}>ALU</span> er regnedelen. Den legger sammen, trekker fra og sammenligner.</li>
              <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.tilstand)}>PC</span> (programteller) lagrer adressen til neste instruksjon.</li>
              <li><span className="t4160-chip" style={brikkeStil(ROLLE_FOR.minne)}>Minne</span> er mye større og tregere enn registrene.</li>
            </ul>
          </div>
          <Figur><FigurDatamaskin /></Figur>
        </div>
        <p className="forsta-merk">Figuren er en forenklet modell av hovedkomponentene, ikke en full oversikt over en moderne prosessor.</p>
      </section>

      <section>
        <h3>3. Hva er en instruksjon, og hva er et instruksjonssett?</h3>
        <div className="forsta-to-kol">
          <div>
            <p>
              En <span className="t4160-nokkel">instruksjon</span> er ett enkelt steg maskinen kan utføre, for eksempel å legge sammen to tall.
              Vi følger <code>add t3, t1, t2</code> gjennom hele forklaringen. <code>t1</code>, <code>t2</code> og <code>t3</code> er navn på
              registre. Figuren viser hva add gjør med verdiene.
            </p>
          </div>
          <Figur><FigurAddBetydning /></Figur>
        </div>
        <div className="forsta-to-kol">
          <div>
            <p>
              <span className="t4160-nokkel">Instruksjonssettet</span> (ISA) er kontrakten mellom program og maskin. Det beskriver hva maskinen
              kan gjøre: hvilke instruksjoner som finnes, hvilke registre som finnes, og hvordan minnet brukes.
            </p>
            <p>
              <span className="t4160-nokkel">Prosessorarkitekturen</span> forklarer hvordan det samme instruksjonssettet bygges i maskinvare,
              for eksempel som enkeltsyklus eller samlebånd. Samme ISA kan bygges på flere måter.
            </p>
          </div>
          <Figur><FigurIsaArkitektur /></Figur>
        </div>
      </section>

      <section>
        <h3>4. Fra programkode til assembly og maskinkode</h3>
        <div className="forsta-to-kol">
          <div>
            <p>
              Programmerere skriver <span className="t4160-nokkel">høynivåkode</span>, for eksempel C. En <span className="t4160-nokkel">kompilator</span> oversetter
              den til <span className="t4160-nokkel">assembly</span>, der hver linje er én instruksjon. En <span className="t4160-nokkel">assembler</span> oversetter
              assembly til <span className="t4160-nokkel">maskinkode</span>, som er bitene maskinvaren leser.
            </p>
            <p>
              Maskinkoden er delt i felt. Opcode alene sier ikke hva instruksjonen gjør. Opcode 0110011 er felles for R-format, og
              både add og sub bruker det. <code>funct3</code> og <code>funct7</code> skiller dem.
            </p>
          </div>
          <Figur><FigurKodeTilMaskin /></Figur>
        </div>
      </section>

      <section>
        <h3>5. Hvordan utfører prosessoren instruksjonen?</h3>
        <p>
          Instruksjonen går gjennom fem steg: <code>IF</code>, <code>ID</code>, <code>EX</code>, <code>MEM</code> og <code>WB</code>.
          Trykk på neste steg for å se hva som skjer i hvert av dem. Figuren viser hvilke deler som er aktive.
        </p>
        <DatastiSteg />
      </section>

      <section>
        <h3>6. Hvordan kan vi gjøre utførelsen raskere?</h3>
        <div className="forsta-to-kol">
          <div>
            <p>Det er tre måter å bygge prosessoren på. Hver løser et problem med den forrige.</p>
            <ul className="forsta-liste">
              <li>
                <strong>Enkeltsyklus.</strong> Hver instruksjon får én syklus. Klokken må være lang nok for den tregeste instruksjonen,
                så add må vente unødvendig. <Lenke til="f4">Forelesning 4</Lenke>
              </li>
              <li>
                <strong>Flersyklus.</strong> Instruksjonen deles i steg med kortere sykluser. Enkle instruksjoner bruker færre steg.
                Problemet er at bare ett steg arbeider om gangen. <Lenke til="f6">Forelesning 6</Lenke>
              </li>
              <li>
                <strong>Samlebånd.</strong> Stegene kjører samtidig for ulike instruksjoner. Én instruksjon blir ikke raskere, men flere blir
                ferdige per tidsenhet. Problemet er at instruksjoner kan avhenge av hverandre. <Lenke til="f7">Forelesning 7</Lenke> og <Lenke til="f8">8</Lenke>
              </li>
            </ul>
          </div>
          <Figur><FigurArkitekturTid /></Figur>
        </div>
        <p className="forsta-merk">Samme fem add-instruksjoner i tre bygg. Ett steg er 200 ps: enkeltsyklus 5000 ps, flersyklus 4000 ps og samlebånd 1800 ps.</p>
      </section>

      <section>
        <h3>7. Hvordan henger de sju hovedtemaene sammen?</h3>
        <p>
          Faget er bygget opp rundt sju temaer. Hvert tema bygger på det forrige, og lenkene peker til forelesningene der de
          blir gjennomgått i detalj.
        </p>
        {TEMAER.map(t => <Tema key={t.nr} {...t} />)}

        <h4 className="forsta-ideer-tittel">Fire idéer som går igjen</h4>
        <div className="forsta-ideer">
          <article className="forsta-ide">
            <h4>Ulike maskiner</h4>
            <p>Mobil, PC og datasenter har ulike krav til strøm og ytelse. Derfor finnes det ulike prosessorer. <Lenke til="f1">Forelesning 1</Lenke></p>
            <Figur><FigurMaskinTyper /></Figur>
          </article>
          <article className="forsta-ide">
            <h4>Hurtigbuffer</h4>
            <p>
              Minnet er mye tregere enn prosessoren. En <span className="t4160-nokkel">hurtigbuffer</span> er et lite, raskt minne nær
              prosessoren, og det holder kopier av det som brukes oftest. <Lenke til="f9">Forelesning 9</Lenke> og <Lenke til="f10">10</Lenke>
            </p>
          </article>
          <article className="forsta-ide">
            <h4>Virtuelt minne</h4>
            <p>
              Hvert program har egne virtuelle adresser. Maskinvaren oversetter dem, og operativsystemet styrer sidetabellen. Det gir
              både bedre utnyttelse av minnet og isolasjon mellom programmene. <Lenke til="f11">Forelesning 11</Lenke>
            </p>
            <Figur><FigurVirtuell /></Figur>
          </article>
          <article className="forsta-ide">
            <h4>Parallellitet</h4>
            <p>
              Uavhengige oppgaver kan kjøres samtidig på flere kjerner. Gevinsten er sjelden like stor som antall kjerner.
              <Lenke til="f12"> Forelesning 12</Lenke>
            </p>
          </article>
        </div>
      </section>

      <section>
        <div className="t4160-husk">
          <div>Et program er instruksjoner i minnet</div>
          <div>Prosessoren henter, dekoder, utfører og skriver resultatet</div>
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
          <a className="navbtn lecture-step lecture-step-previous" href={SUBJECT_HREF}><span aria-hidden="true">←</span><span>Fagsiden</span></a>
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
