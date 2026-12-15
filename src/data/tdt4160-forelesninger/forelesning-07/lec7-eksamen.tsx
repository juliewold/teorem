import { type ReactNode } from "react";
import { LosningSteg, Steg as LosningSteglinje, Tall } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { Svar } from "../shared/innhold";
import { INAKTIV_STIL, ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import { K22_STEG_PS, PROGRAM, STEG, farerFra, klokkeperiode, samlebandSykler, stegVed, verdierIRegister, type Avhengighet, type Instr, type Signal, type Steg } from "./lec7-logikk";
import { StegBrikke } from "./lec7-visuelt";
import { FigurKomplettDatasti } from "./lec7-datasti";
import { STEG_ROLLE } from "./lec7-oppsett";

// Eksamensoppgavene i forelesning 7. Oppgavetekstene er parafraser, og kortene merkes som det i Oppgavekort.
// Hver oppgave er et sammenleggbart oppgavekort, lukket som standard, slik som i forelesning 1–6.

// Felles oppsett for oppgavene: oppgaven, det som er gitt og hva du må kunne står øverst i kortet.
function Eksamen({ kilde, tittel, oppgave, gitt = [], kunne = [], ikkeNodvendig = [], finne, referanse = [], losning, svar, merk }: {
  kilde: string;
  tittel: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  ikkeNodvendig?: string[];
  finne?: ReactNode;
  referanse?: { hva: string; sted: string }[];
  losning: ReactNode;
  svar: ReactNode;
  merk?: ReactNode;
}) {
  return (
    <Oppgavekort
      kilde={kilde}
      tittel={tittel}
      kunne={kunne}
      oppgave={<>
        {oppgave}
        {finne && <div className="t4160-merk"><strong>Finn:</strong> {finne}</div>}
        {gitt.length > 0 && <p className="t4160-merk">Gitt: {gitt.join(" · ")}.</p>}
        {ikkeNodvendig.length > 0 && <p className="t4160-merk">Ikke nødvendig: {ikkeNodvendig.join(" · ")}.</p>}
        {referanse.length > 0 && <p className="t4160-merk">Slå opp: {referanse.map(r => `${r.hva} (${r.sted})`).join(" · ")}.</p>}
      </>}
      losning={losning}
      svar={<>{svar}{merk}</>}
    />
  );
}
// Alle tall er kontrollert mot eksamensfasiten (D25, K22, 23D, K24 og K25) og mot utregningen i lec7-logikk.ts.

// Verdiene til signalene i et register, som brikker med samme farge som i kontrollordet.
function Signalrad({ verdier }: { verdier: Partial<Record<Signal, string | number>> }) {
  return (
    <span className="t4160-f7-signaler t4160-f7-signaler-rad">
      {(Object.keys(verdier) as Signal[]).map(s => {
        const v = verdier[s]!;
        const stil = v === 1 ? brikkeStil(ROLLE_FOR.verdi) : v === 0 ? INAKTIV_STIL : { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent" };
        return (
          <span key={s} className="t4160-f7-signal" style={stil}>
            <span className="t4160-f7-signal-navn">{s}</span>
            <strong>{String(v)}</strong>
          </span>
        );
      })}
    </span>
  );
}

// Stolpene for stegtidene, med det tregeste steget uthevet. Brukes i 22K-kortet.
function StegStolper({ tider, uthev }: { tider: Record<Steg, number>; uthev: number }) {
  const maks = Math.max(...Object.values(tider));
  return (
    <div className="t4160-f7-stolper" role="img" aria-label="Tiden for hvert steg i ps">
      {STEG.map(s => (
        <div key={s} className="t4160-f7-stolpe-rad">
          <StegBrikke steg={s} />
          <div className="t4160-f7-stolpe-bane">
            <span style={{ width: `${(tider[s] / maks) * 100}%`, background: tider[s] === uthev ? rolleStil(STEG_ROLLE[s]).c : "var(--muted)" }} />
          </div>
          <span className="t4160-f7-stolpe-tall">{tider[s]} ps{tider[s] === uthev ? " · klokkeperioden" : ""}</span>
        </div>
      ))}
    </div>
  );
}

// Samlebåndsdiagrammet for en sekvens. Stiplet ramme markerer steget der en datafare gjelder: lesingen i ID og skrivingen i WB.
function SamlebandsDiagram({ program, fare }: { program: Instr[]; fare: Avhengighet[] }) {
  const sykler = samlebandSykler(program.length);
  const markert = "1px dashed var(--fg)";
  return (
    <div className="t4160-f8-scroll">
    <div className="t4160-f7-diagram" style={{ gridTemplateColumns: `minmax(120px, max-content) repeat(${sykler}, minmax(38px, 1fr))` }} role="table" aria-label="Samlebåndsdiagram for sekvensen">
      <div className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</div>
      {Array.from({ length: sykler }, (_, c) => (
        <div key={c} className="t4160-f7-celle t4160-f7-hode" role="columnheader">{c + 1}</div>
      ))}
      {program.map((ins, i) => (
        <div key={i} className="t4160-f7-rad-diagram" style={{ display: "contents" }}>
          <div className="t4160-f7-celle t4160-f7-instr" role="rowheader"><code>I{i + 1}</code> {ins.tekst}</div>
          {Array.from({ length: sykler }, (_, c) => {
            const steg = stegVed(i, c + 1);
            const fareHer = fare.some(a => (a.til === i && steg === "ID") || (a.fra === i && steg === "WB"));
            return (
              <div key={c} className="t4160-f7-celle" role="cell" style={fareHer ? { outline: markert, outlineOffset: -3 } : undefined}>
                {steg && <span className="t4160-chip" style={brikkeStil(STEG_ROLLE[steg])}>{steg}</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
    </div>
  );
}

// ---- D25 6.1: kontrollsignalene i én klokkesyklus ----

const D25_SYKEL = 5;

export function EksamenD25Kontroll() {
  const idEx = verdierIRegister("addi", "ID/EX");
  const exMem = verdierIRegister("lw", "EX/MEM");
  const memWb = verdierIRegister("sw", "MEM/WB");
  return (
    <Eksamen
      kilde="D25 6.1 · Kontrollsignaler"
      tittel="Kontrollsignalene i én klokkesyklus"
      oppgave={
        <>
          <p>Figuren viser en bestemt klokkesyklus i utføringen av et program på en samlebåndsprosessor. Instruksjonene er I1 <code>sw x1, 0(x2)</code>, I2 <code>lw x1, 4(x2)</code>, I3 <code>addi x3, x2, 4</code> og I4 <code>beq x4, x5, merkelapp</code>.</p>
          <p>Hva er verdien til kontrollsignalene i ID/EX, EX/MEM og MEM/WB i denne syklusen? Bruk «X» (don’t care) når du kan. Riktig svar gir 0,5 poeng, feil svar gir −0,25 poeng, og ubesvart gir 0.</p>
        </>
      }
      gitt={["figuren av klokkesyklusen, med I1 i WB, I2 i MEM, I3 i EX og I4 i ID", "kontrollsignalene i de tre samlebåndsregistrene"]}
      kunne={["hvilke signaler som brukes i hvilket steg", "at kontrollordet følger instruksjonen gjennom samlebåndsregistrene"]}
      merk={<p>Faglærers anmerkning i fasiten: bommer du på klokkesyklusen, men tenker riktig, kan du få inntil 3 poeng, forutsatt at 6.2 viser forståelsen. Fasiten vurderer bare den viste syklusen, og det gjør vi også.</p>}
      finne={<p>Verdien til hvert signal i de tre samlebåndsregistrene i denne klokkesyklusen.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Finn hvilken instruksjon som er i hvert steg" hvorfor="Et register mellom to steg holder instruksjonen som er i steget etter. Da ser du hvilken instruksjon som bruker signalene i hvert register.">
            <FigurKomplettDatasti program={PROGRAM.d25} sykel={D25_SYKEL} />
          </LosningSteglinje>
          <LosningSteglinje tittel="ID/EX holder I3 (addi), som er i EX" hvorfor="ID/EX står mellom ID og EX. Signalene til EX og de som gjenstår for MEM og WB må derfor ligge i registeret. addi regner ut en verdi i ALU, skriver ikke minne og skriver til registeret.">
            <Signalrad verdier={idEx} />
          </LosningSteglinje>
          <LosningSteglinje tittel="EX/MEM holder I2 (lw), som er i MEM" hvorfor="lw leser minnet i MEM og skal skrive verdien til registeret i WB. Derfor er MemRead 1, MemWrite 0, og MemtoReg og RegWrite er satt for WB.">
            <Signalrad verdier={exMem} />
          </LosningSteglinje>
          <LosningSteglinje tittel="MEM/WB holder I1 (sw), som er i WB" hvorfor="sw skal ikke skrive til registeret, så RegWrite er 0. Da spiller verdien til MemtoReg ingen rolle, og den er X.">
            <Signalrad verdier={memWb} />
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <ul>
          <li>ID/EX: ALUSrc = 1, MemWrite = 0, MemRead = 0, RegWrite = 1</li>
          <li>EX/MEM: MemWrite = 0, MemRead = 1, RegWrite = 1, MemtoReg = 1</li>
          <li>MEM/WB: RegWrite = 0, MemtoReg = X</li>
        </ul>
      }
    />
  );
}

// ---- D25 6.2: forklaring av kontrollsignalene ----

export function EksamenD25Forklaring() {
  return (
    <Eksamen
      kilde="D25 6.2 · Forklaring av kontrollsignalene"
      tittel="Hva kontrollsignalene gjør"
      oppgave={<p>Forklar hvordan kontrollsignalene sørger for at programmet i 6.1 utføres riktig. Forklaringen skal dekke alle kontrollsignaler unntatt ALUOp for I1, I2 og I3.</p>}
      kunne={["hvilke signaler hver instruksjonstype setter i sitt steg", "at signalene følger instruksjonen og brukes når den kommer til steget"]}
      finne={<p>Hva hvert signal gjør for I1, I2 og I3 i denne klokkesyklusen.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="I1 (sw) i WB: ingen skriv til registeret" hvorfor="sw skriver til minnet i MEM, og det er ingen verdi å skrive til registeret. RegWrite = 0, og MemtoReg er X fordi det ikke brukes.">
            <Signalrad verdier={{ RegWrite: 0, MemtoReg: "X" }} />
          </LosningSteglinje>
          <LosningSteglinje tittel="I2 (lw) i MEM: les fra minnet, og send signalene videre" hvorfor="lw skal lese minnet nå, så MemRead = 1. Det skal ikke skrive, så MemWrite = 0, og det er ingen hopp, så Branch = 0. MemtoReg = 1 og RegWrite = 1 sendes videre, så verdien fra minnet skrives til registeret i neste sykel.">
            <Signalrad verdier={{ MemRead: 1, MemWrite: 0, Branch: 0, MemtoReg: 1, RegWrite: 1 }} />
          </LosningSteglinje>
          <LosningSteglinje tittel="I3 (addi) i EX: ALU-resultatet skrives til registeret" hvorfor="addi legger sammen x2 og tallet 4. ALUSrc = 1 gir ALU-en tallet 4 i stedet for registerverdien. I MEM gjør den ingenting (Branch, MemRead og MemWrite er 0), og i WB skrives ALU-resultatet (MemtoReg = 0, RegWrite = 1).">
            <Signalrad verdier={{ ALUSrc: 1, Branch: 0, MemRead: 0, MemWrite: 0, MemtoReg: 0, RegWrite: 1 }} />
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>I1 er sw. Den skriver ikke til registeret, så RegWrite er 0, og MemtoReg er X. I2 er lw. Den leser minnet (MemRead = 1), skriver ikke (MemWrite = 0), og er ikke et hopp (Branch = 0). MemtoReg = 1 og RegWrite = 1 sendes videre, så verdien fra minnet skrives til registeret. I3 er addi. ALUSrc = 1 gir tallet 4 til ALU-en, og ingen minneaksess (MemRead = MemWrite = 0). MemtoReg = 0 og RegWrite = 1 skriver ALU-resultatet til registeret.</p>
          <p className="t4160-merk">Signalet ALUOp er utelatt, som oppgaven ber om.</p>
        </>
      }
    />
  );
}

// ---- 22K 1: klokkeperioden ----

export function EksamenK22Klokke() {
  const klokke = klokkeperiode(K22_STEG_PS);
  return (
    <Eksamen
      kilde="August 2022, oppgave 1 · Klokkeperiode"
      tittel="Klokkeperioden for fem steg"
      oppgave={<p>En 5-stegs samlebåndsmaskin har disse stegtidene: henting 305 ps, dekoding 275 ps, utføring 280 ps, minneaksess 305 ps og tilbakeskriving 250 ps. Hva er klokkeperioden for hele datastien? Oppgaven gir 3 poeng.</p>}
      gitt={["tiden for hvert av de fem stegene i ps"]}
      kunne={["at klokkeperioden er det tregeste steget, og ikke summen av stegene"]}
      ikkeNodvendig={["cache-regnestykket i samme oppgave"]}
      finne={<p>Klokkeperioden, altså lengden på én sykel i samlebåndet.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Sammenlign stegene" hvorfor="Samlebåndet kan ikke gå raskere enn det tregeste steget, fordi alle steg må bli ferdige før neste sykel starter.">
            <StegStolper tider={K22_STEG_PS} uthev={klokke} />
          </LosningSteglinje>
          <LosningSteglinje tittel="Velg det tregeste steget" hvorfor="IF og MEM er like lange, med 305 ps. Begge er lengst, så klokkeperioden er 305 ps.">
            <p>Klokkeperioden = maks(305, 275, 280, 305, 250) = <Tall rolle="tilstand">{klokke} ps</Tall>.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Klokkeperioden er <strong>305 ps</strong>, fordi det tregeste steget (henting og minneaksess) bestemmer klokken. Frekvensen ble ikke spurt om.</p>}
    />
  );
}

// ---- K25 3.1: antall klokkesykler ----

export function EksamenK25Sykler() {
  return (
    <Eksamen
      kilde="Kontinuasjonseksamen 2025, oppgave 3.1 · Kjøretid"
      tittel="Antall klokkesykler for fem instruksjoner"
      oppgave={
        <>
          <p>Programmet under kjører på 5-stegs samlebåndsprosessoren: <code>addi x1, x0, 10</code> · <code>addi x2, x0, 11</code> · <code>addi x3, x0, 12</code> · <code>add x3, x1, x1</code> · <code>add x5, x2, x3</code>.</p>
          <p>Hvor mange klokkesykler tar det å kjøre programmet? Begrunn svaret. Oppgaven gir 2 poeng.</p>
        </>
      }
      gitt={["programmet med fem instruksjoner", "5-stegs samlebåndsprosessor"]}
      kunne={["at n instruksjoner uten stans bruker n + 4 sykler", "at den første instruksjonen er ferdig i sykel 5"]}
      finne={<p>Antall klokkesykler fra den første instruksjonen starter til den siste er ferdig.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Tell instruksjonene" hvorfor="Hver instruksjon går gjennom de fem stegene, og de starter en sykel etter hverandre.">
            <p>n = 5 instruksjoner.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Den første er ferdig i sykel 5" hvorfor="Den første instruksjonen trenger fem sykler, én for hvert steg: IF, ID, EX, MEM og WB.">
            <p>I1 er i WB i sykel <Tall rolle="tilstand">5</Tall>.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Én ferdig per sykel" hvorfor="Når samlebåndet er i gang, blir én instruksjon ferdig i hver sykel. De fire siste instruksjonene legger til én sykel hver.">
            <p>5 + (5 − 1) = <Tall rolle="tilstand">9</Tall> sykler, altså n + 4 = 5 + 4 = 9.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={<p>Programmet tar <strong>9 klokkesykler</strong>.</p>}
      merk={<p>Fasiten teller 9 og ser bort fra farer. Avhengigheten fra I4 til I5 gjelder x3 og har avstand 1, så den blir en datafare i denne designen. F8 viser hvordan den løses.</p>}
    />
  );
}

// ---- 23D 4a: avhengigheter ----

export function EksamenD23Avhengigheter() {
  return (
    <Eksamen
      kilde="Desember 2023, oppgave 4a · Avhengigheter"
      tittel="Avhengigheter i en sekvens"
      oppgave={
        <>
          <p>Sekvensen under kjøres på en 5-stegs samlebåndsprosessor:</p>
          <p><code>1: add a4, a2, a3</code> · <code>2: sw t0, 100(a4)</code> · <code>3: lw t1, 200(a4)</code> · <code>4: sub t2, t0, t1</code></p>
          <p>Identifiser avhengighetene i sekvensen. Skriv linjenummer mellom avhengighetene og hvilke register det gjelder.</p>
        </>
      }
      gitt={["fire instruksjoner med linjenummer 1 til 4"]}
      merk={<p>Kortet dekker delspørsmål a (6 poeng). Delspørsmål b om stans og avhengigheter i samlebåndet står i F8.</p>}
      referanse={[{ hva: "Registernavnene a4, t0 og t1 har registernummer i registertabellen", sted: "registertabellen" }]}
      kunne={["en avhengighet går fra en instruksjon som skriver et register til en som leser det"]}
      finne={<p>Hvilke par av instruksjoner som er avhengige, og hvilket register det gjelder.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Finn hvilke register som skrives" hvorfor="En avhengighet må ha en skriver først og en leser etterpå. Derfor starter vi med hva hver instruksjon skriver.">
            <p>1 skriver <Tall rolle="mål">a4</Tall>, og 3 skriver <Tall rolle="mål">t1</Tall>. 2 og 4 skriver ikke til registerfila.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Finn hvilke register som leses" hvorfor="Så sjekker vi hva de andre instruksjonene leser, og om det er en skriver tidligere i sekvensen.">
            <p>2 leser <Tall rolle="kilde">a4</Tall> og <Tall rolle="kilde2">t0</Tall>. 3 leser <Tall rolle="kilde">a4</Tall>. 4 leser <Tall rolle="kilde2">t0</Tall> og <Tall rolle="kilde">t1</Tall>.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Par skriver og leser" hvorfor="Et par gir en avhengighet bare når leseren bruker registeret som skriveren har endret.">
            <p>2 og 1 gjelder a4. 3 og 1 gjelder a4. 4 og 3 gjelder t1.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Tegn samlebåndsdiagrammet" hvorfor="Diagrammet viser når verdien er klar. Avhengigheten blir en fare når leseren er i ID før skriveren har skrevet verdien i WB. Den stiplede rammen viser disse stegene.">
            <SamlebandsDiagram program={PROGRAM.d23} fare={farerFra(PROGRAM.d23)} />
          </LosningSteglinje>
          <LosningSteglinje tittel="Sjekk det som ikke gir avhengighet" hvorfor="t0 skrives ikke av noen instruksjon i sekvensen, så lesingen av t0 er ikke en avhengighet. Det er den samme verdien hele veien.">
            <p>Ingen avhengighet på t0.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <ul>
          <li>2 og 1: a4</li>
          <li>3 og 1: a4</li>
          <li>4 og 3: t1</li>
        </ul>
      }
    />
  );
}

// ---- K24 3.2: avhengigheter ----

export function EksamenK24Avhengigheter() {
  return (
    <Eksamen
      kilde="Kontinuasjonseksamen 2024, oppgave 3.2 · Avhengigheter"
      tittel="Avhengigheter over flere instruksjoner"
      oppgave={
        <>
          <p>Programmet har fem instruksjoner: I1 <code>addi t1, zero, 8</code>, I2 <code>addi t2, t1, 2</code>, I3 <code>addi t3, zero, 5</code>, I4 <code>addi t4, t3, 5</code> og I5 <code>add t5, t2, t4</code>.</p>
          <p>Hvilke avhengigheter har programmet? Oppgaven gir 5 poeng.</p>
        </>
      }
      gitt={["programmet med de fem instruksjonene"]}
      kunne={["forskjellen på en avhengighet og en fare", "at en avhengighet kan gå over flere instruksjoner"]}
      finne={<p>Hvilke par av instruksjoner som er avhengige, og hvilket register som gir avhengigheten.</p>}
      losning={
        <LosningSteg>
          <LosningSteglinje tittel="Gå gjennom hvert register som leses" hvorfor="Hver instruksjon som leser et register, må sjekkes mot den siste instruksjonen før den som skrev det.">
            <p>I2 leser t1, som I1 skriver. I4 leser t3, som I3 skriver. I5 leser t2 og t4, som I2 og I4 skriver.</p>
          </LosningSteglinje>
          <LosningSteglinje tittel="Med en avhengighet som går over flere steg" hvorfor="I5 er avhengig av I2 og I4 direkte. Siden I2 er avhengig av I1, og I4 av I3, er I5 også avhengig av I1 og I3, men det er ikke en direkte avhengighet.">
            <p>I5 er avhengig av I2 og I4, og dermed implisitt av I1 og I3.</p>
          </LosningSteglinje>
        </LosningSteg>
      }
      svar={
        <>
          <p>I2 er avhengig av I1. I4 er avhengig av I3. I5 er avhengig av I2 og I4 (og dermed implisitt av I1 og I3).</p>
          <p className="t4160-merk">En avhengighet er en egenskap ved programmet. En fare er en avhengighet som gir feil på en bestemt samlebåndsprosessor. I1 til I2, I3 til I4 og I4 til I5 har avstand 1, og er farer i denne designen. Avhengigheten fra I2 til I5 har avstand 3, og gir ingen fare.</p>
        </>
      }
    />
  );
}

// ---- Prøv selv: egenutviklede oppgaver ----

export function ProvSelvSamleband() {
  return (
    <div className="t4160-f7-prov">
      <section className="t4160-f7-oppgave">
        <p><span className="t4160-ek-merke">Egenutviklet</span> Et samlebånd med fem steg kjører 20 instruksjoner uten farer. Hvor mange sykler bruker det, og hva er CPI?</p>
        <Svar sporsmal="Vis svaret">
          <p>n + 4 = 20 + 4 = <strong>24 sykler</strong>. CPI = 24 / 20 = <strong>1,2</strong>.</p>
        </Svar>
      </section>
      <section className="t4160-f7-oppgave">
        <p><span className="t4160-ek-merke">Egenutviklet</span> Stegene tar 150, 100, 200, 200 og 100 ps. Hva er klokkeperioden, og hvor mye raskere er samlebåndet enn enkeltsyklus for 1000 lw-instruksjoner?</p>
        <Svar sporsmal="Vis svaret">
          <p>Klokkeperioden er 200 ps, fordi det tregeste steget er 200 ps. Enkeltsyklus bruker summen, 750 ps, så 1000 · 750 = 750 000 ps. Samlebåndet bruker (1000 + 4) · 200 = 200 800 ps. Speedupen er 750 000 / 200 800 = <strong>3,74</strong>.</p>
        </Svar>
      </section>
    </div>
  );
}

