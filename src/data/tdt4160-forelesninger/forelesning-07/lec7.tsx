import { type ReactNode } from "react";
import { Figur } from "../shared/innhold";
import { EksamenD23Avhengigheter, EksamenD25Forklaring, EksamenD25Kontroll, EksamenK22Klokke, EksamenK24Avhengigheter, EksamenK25Sykler, ProvSelvSamleband } from "./lec7-eksamen";
import { FigurDatastiEnkel, FigurFarer, FigurStegRekke, FigurTidSammenligning, StegBrikke } from "./lec7-visuelt";
import { SimKontrollord, SimSammenligning, SimSamleband, SimYtelse } from "./lec7-sim";
import { PROGRAM, STEG } from "./lec7-logikk";

// Forelesning 7: samlebåndsprosessoren med fem steg. Eksamen styrer innholdet, og figurene og simuleringene
// forklarer hvert steg. Rollefargene er de samme som i forelesning 3 til 6, og hvert steg har sin egen farge.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

const TRINN = [
  "Sammenlign de tre prosessorene for samme program, og se hva samlebåndet vinner",
  "Se de fem stegene og samlebåndsregistrene, og hvem som er i hvert steg",
  "Følg instruksjonene i tidsdiagrammet, og se samme sykel i datastien",
  "Se hvordan kontrollordet følger instruksjonen gjennom registrene",
  "Regn ut klokkeperiode, sykler og speedup, og løs eksamensoppgavene",
  "Finn avhengighetene i programmet, og se hvilke som blir farer",
];

// ---- Tema 7.1: Samlebånd og ytelse ----

export function Tema71() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Flersykelprosessoren gjør én instruksjon av gangen. Samlebåndet lar flere instruksjoner være i ulike steg samtidig, og gir mye høyere gjennomstrømning.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper sammenlignet med enkeltsyklus og flersykel</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: oppstartskostnad og balanse</span>
      </Mal>

      <h3>1. Hvorfor samlebånd?</h3>
      <p>Flersykelprosessoren gjør én instruksjon ferdig før den neste starter, og de fleste enhetene står ubrukt i de fleste syklene. Samlebåndet utnytter at de fem stegene i en instruksjon kan kjøres samtidig for ulike instruksjoner.</p>
      <p><strong>Klesvask:</strong> Vaske, tørke og brette én haug av gangen tar tid. Med samlebånd begynner du å vaske neste haug mens den første tørkes. Etter oppstarten blir én haug ferdig i hver periode.</p>

      <h3>2. Tre prosessorer, samme program</h3>
      <Figur tekst="Tre instruksjoner: enkeltsyklus bruker 800 ps per instruksjon (lw). Samlebåndet starter den neste instruksjonen før den forrige er ferdig.">
        <FigurTidSammenligning />
      </Figur>
      <SimSammenligning />

      <h3>3. Fordeler og ulemper</h3>
      <ul>
        <li><strong>Enkeltsyklus:</strong> enkel å bygge, men klokkeperioden må romme den lengste instruksjonen, og de andre venter.</li>
        <li><strong>Flersykel:</strong> kort klokkeperiode og gjenbruk av enheter, men én instruksjon av gangen gir dårlig ytelse.</li>
        <li><strong>Samlebånd:</strong> én instruksjon fullføres per klokkesykel når samlebåndet er fullt, men det koster ekstra samlebåndsregistre og gir farer.</li>
      </ul>

      <h3>4. Oppstart og balanse</h3>
      <p>Samlebåndet med n steg bruker n − 1 sykler på å fylle seg, og klokkeperioden er det tregeste steget. Er stegene like lange, blir speedupen nær n. Er de ulike, blir speedupen mindre.</p>
      <p>Med 800 ps i enkeltsyklus og fem like lange steg: 800 ps / 5 = 160 ps, altså ideelt 5 ganger raskere. Stegene i forelesningen har 200 ps som lengste steg, så speedupen blir 800 / 200 = 4.</p>
    </div>
  );
}

// ---- Tema 7.2: De fem stegene og samlebåndsregistrene ----

export function Tema72() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Samlebåndet deler instruksjonen i fem steg. Hvert steg bruker en egen del av datastien, og registrene mellom stegene holder verdiene som den neste instruksjonen trenger.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de fem stegene og hva de gjør</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvilke samlebåndsregistre som finnes</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne gjengi og forklare figur 4.43</span>
      </Mal>

      <h3>1. Fem steg, fire registre</h3>
      <Figur tekst="De fem stegene i rekke. Stegfargene er faste i hele forelesningen, og registeret mellom to steg holder verdiene for det neste steget.">
        <FigurStegRekke />
      </Figur>
      <ul className="t4160-f7-stegliste">
        {STEG.map(s => <li key={s}><StegBrikke steg={s} /> {stegBeskrivelse(s)}</li>)}
      </ul>

      <h3>2. Hva registrene holder</h3>
      <p>Et samlebåndsregister er et vanlig register mellom to steg. Det lagrer verdiene som det neste steget trenger, fordi instruksjonen er i et nytt steg hver sykel.</p>
      <table className="t4160-tabell">
        <thead><tr><th>Register</th><th>Mellom</th><th>Holder</th></tr></thead>
        <tbody>
          <tr><td>IF/ID</td><td>IF og ID</td><td>Instruksjonen som ble hentet, og PC + 4</td></tr>
          <tr><td>ID/EX</td><td>ID og EX</td><td>Registerverdiene rs1 og rs2, immediate-verdien, rd, og signalene for EX, MEM og WB</td></tr>
          <tr><td>EX/MEM</td><td>EX og MEM</td><td>ALU-resultatet, verdien som skal skrives til minnet, rd, og signalene for MEM og WB</td></tr>
          <tr><td>MEM/WB</td><td>MEM og WB</td><td>Verdien som skal skrives til registeret (ALU-resultat eller minneverdi), rd, og signalene MemtoReg og RegWrite</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">Samlebåndsprosessoren bruker de samme enhetene som enkeltsyklusprosessoren. Forskjellen er samlebåndsregistrene mellom stegene.</p>

      <h3>3. Samlebåndet i én figur</h3>
      <p>Enkel tegning først: fem steg, og ett register mellom hvert av dem. Den fullstendige datastien kommer i tema 7.3.</p>
      <Figur tekst="De fem stegene med programmet add, lw og beq ved sykel 3. Det aktive steget får sin farge.">
        <FigurDatastiEnkel program={PROGRAM.kontroll} sykel={3} />
      </Figur>

      <details className="t4160-utvidelse">
        <summary>Hvorfor skriver registerfila i første halvdel av sykelen?</summary>
        <p>Registerfila skriver i første halvdel og leser i andre halvdel av sykelen. Da kan en instruksjon i ID lese en verdi som WB skriver i samme sykel. Det er grunnen til at en avhengighet med avstand 3 ikke er en fare i denne designen.</p>
      </details>
    </div>
  );
}

function stegBeskrivelse(s: (typeof STEG)[number]): string {
  switch (s) {
    case "IF": return "Henter instruksjonen fra instruksjonsminnet, og legger til 4 på PC-en.";
    case "ID": return "Dekoder instruksjonen, og leser registrene rs1 og rs2. Kontrollenheten lager kontrollordet her.";
    case "EX": return "ALU utfører operasjonen, eller regner ut adressen til lw og sw.";
    case "MEM": return "lw leser fra minnet, og sw skriver til minnet. Andre instruksjoner gjør ingenting her.";
    case "WB": return "Resultatet skrives til registeret rd.";
  }
}

// ---- Tema 7.3: Tidsdiagrammet og datastien ----

export function Tema73() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Tidsdiagrammet viser hvilket steg hver instruksjon er i, sykel for sykel. Datastien under viser samme sykel, med multiplekserne og samlebåndsregistrene, så du kjenner igjen figuren fra eksamen.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: lage et tidsdiagram for en sekvens uten farer</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: n + 4 sykler for n instruksjoner</span>
      </Mal>

      <h3>1. Slik fyller du ut tabellen</h3>
      <ol className="t4160-kjede-vertikal">
        <li><span className="t4160-steg-nr">1</span>Skriv IF for den første instruksjonen i sykel 1.</li>
        <li><span className="t4160-steg-nr">2</span>Hver sykel flytter du alle instruksjonene ett steg til høyre, og den nye instruksjonen starter i IF.</li>
        <li><span className="t4160-steg-nr">3</span>Stopp når den siste instruksjonen er i WB. Antall kolonner er antall sykler.</li>
      </ol>
      <p>Eksempel: add, lw og beq. I sykel 3 er I1 i EX, I2 i ID og I3 i IF.</p>

      <h3>2. Følg én instruksjon, og så flere</h3>
      <p>Prøv programmene i simuleringen. Hver instruksjon starter en sykel etter den forrige, og går gjennom alle fem stegene.</p>
      <SimSamleband />

      <details className="t4160-utvidelse">
        <summary>Hva betyr multiplekserne og signalene?</summary>
        <ul>
          <li><strong>PCSrc:</strong> velger neste PC. 0 gir PC+4, og 1 gir hoppadressen fra EX/MEM, når grenen er tatt.</li>
          <li><strong>ALUSrc:</strong> velger andre ALU-input. 0 gir registerverdien, og 1 gir immediate-verdien.</li>
          <li><strong>MemtoReg:</strong> velger verdien som skrives til registeret. 0 gir ALU-resultatet, og 1 gir verdien fra minnet.</li>
          <li><strong>RegWrite, MemRead, MemWrite og Branch:</strong> styrer om registeret, minnet eller hoppet brukes i det steget.</li>
        </ul>
        <p>Samlebåndsregistrene holder signalene som de neste stegene trenger. Det er derfor registrene viser færre signaler nedover.</p>
      </details>

      <h3>3. Oppstart, full flyt og tømming</h3>
      <p>Den første instruksjonen bruker fem sykler, og hver neste fullføres én sykel senere. Samlebåndet bruker fire sykler på å fylle seg (oppstart), og fire sykler etter at siste instruksjon er hentet til den er ferdig (tømming). Det som er igjen, n − 4 sykler, er full flyt der alle fem stegene er i bruk. Totalt blir det n + 4 sykler.</p>
      <p className="t4160-f7-formel">Sykler = n + 4</p>
    </div>
  );
}

// ---- Tema 7.4: Kontrollsignaler gjennom samlebåndet ----

export function Tema74() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Kontrollenheten ligger i ID, og lager hele kontrollordet for instruksjonen. Hvert samlebåndsregister sender videre signalene som de neste stegene trenger, og bruker dem ikke lenger etter hvert steg.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hvilke signaler som brukes i EX, MEM og WB</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: hva som ligger i hvert samlebåndsregister</span>
      </Mal>

      <h3>1. Kontrollordet følger instruksjonen</h3>
      <p>Velg en instruksjonstype og et register. Signalene som er brukt, er nedtonet. De som gjenstår, følger instruksjonen videre.</p>
      <SimKontrollord />

      <h3>2. Hvor verdiene kommer fra</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Verdi</th><th>Kommer fra</th><th>Brukes i</th></tr></thead>
        <tbody>
          <tr><td>Kontrollsignalene</td><td>Opcode-feltet i instruksjonen, dekodet av kontrollenheten</td><td>Lages i ID, og sendes videre i registrene</td></tr>
          <tr><td>Registerverdiene rs1 og rs2</td><td>Registerfila, lest i ID</td><td>EX (ALU), og MEM for sw</td></tr>
          <tr><td>Immediate-verdien</td><td>Instruksjonsbitene, utvidet av Imm Gen i ID</td><td>EX (ALU), eller adressen i MEM</td></tr>
          <tr><td>ALUOp</td><td>Kontrollenheten, ut fra opcode</td><td>EX, der ALU-kontrollen velger operasjonen</td></tr>
          <tr><td>MemRead, MemWrite og Branch</td><td>Kontrollenheten i ID</td><td>MEM</td></tr>
          <tr><td>MemtoReg og RegWrite</td><td>Kontrollenheten i ID</td><td>WB</td></tr>
        </tbody>
      </table>

      <h3>3. Eksamen: kontrollsignaler i en klokkesyklus</h3>
      <EksamenD25Kontroll />
      <EksamenD25Forklaring />
    </div>
  );
}

// ---- Tema 7.5: Ytelse, klokkeperiode og speedup ----

export function Tema75() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Klokkeperioden i samlebåndet er lengden på det tregeste steget. Speedupen fra enkeltsyklus avhenger av hvor like stegene er, og av hvor mange instruksjoner programmet har.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: klokkeperiode, sykler, CPI og speedup</span>
        <span className="t4160-kt t4160-kt-slaa">Kan slå opp: stegtidene i oppgaven</span>
      </Mal>

      <div className="t4160-f7-formler" aria-label="Formlene for klokkeperiode, sykler, CPI og speedup">
        <div><span>Klokkeperiode</span><strong>det tregeste steget</strong></div>
        <div><span>Sykler i samlebånd</span><strong>n + 4</strong></div>
        <div><span>CPI</span><strong>sykler / n</strong></div>
        <div><span>Speedup</span><strong>tid enkeltsyklus / tid samlebånd</strong></div>
      </div>

      <h3>1. Regn ut selv</h3>
      <p>Stegene i forelesningen er IF 200 ps, ID 100 ps, EX 200 ps, MEM 200 ps og WB 100 ps. Klokkeperioden er 200 ps, og speedupen går mot 800 / 200 = 4 når n blir stor. Med perfekt balanse går den mot 5. Endre stegtidene og antall instruksjoner under, så vises alle mellomregningene.</p>
      <SimYtelse />

      <h3>2. Eksamen: klokkeperiode og antall sykler</h3>
      <EksamenK22Klokke />
      <EksamenK25Sykler />

      <h3>3. Prøv selv</h3>
      <ProvSelvSamleband />
    </div>
  );
}

// ---- Tema 7.6: Avhengigheter og farer ----

export function Tema76() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">En avhengighet er en egenskap ved programmet. En fare oppstår når avhengigheten gir feil på samlebåndet. Her ser vi hvilke farer som finnes, og hva som løses i neste forelesning.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: avhengighet og fare er ikke det samme</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de tre hovedgruppene av farer</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: de fire strategiene, på grunnprinsippnivå</span>
      </Mal>

      <h3>1. De tre hovedgruppene</h3>
      <Figur tekst="Strukturfare, datafare og kontrollfare. Hver er tegnet som den konkrete situasjonen den oppstår i.">
        <FigurFarer />
      </Figur>
      <ul>
        <li><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel.</li>
        <li><strong>Datafare:</strong> en instruksjon leser et register før en tidligere instruksjon har skrevet det.</li>
        <li><strong>Kontrollfare:</strong> vi vet ikke hvilken instruksjon som skal hentes før et hopp er avgjort.</li>
      </ul>

      <h3>2. Et lite eksempel</h3>
      <p>Programmet addi t1, x0, 17 · addi t2, x0, 13 · add s0, t1, t2 gir feil svar på samlebåndet. add er i ID i sykel 4, men addi skriver t1 først i WB i sykel 5. Den leser derfor den gamle verdien. Samme problem gjelder t2, som skrives i sykel 6.</p>

      <h3>3. De fire strategiene</h3>
      <ul>
        <li><strong>Unngåelse:</strong> maskinvaren er bygd slik at to instruksjoner ikke trenger samme enhet i samme sykel. Eksempel: registerfila kan lese to registre og skrive ett i samme sykel.</li>
        <li><strong>Videresending:</strong> resultatet sendes direkte til instruksjonen som trenger det, før det er skrevet til registeret.</li>
        <li><strong>Stans:</strong> samlebåndet holder igjen og setter inn en boble når videresending ikke er nok.</li>
        <li><strong>Prediksjon:</strong> prosessoren gjetter utfallet av et hopp, og rydder opp hvis gjetningen er feil.</li>
      </ul>

      <h3>4. Eksamen: avhengigheter</h3>
      <EksamenK24Avhengigheter />
      <EksamenD23Avhengigheter />

      <details className="t4160-utvidelse">
        <summary>Hva løses i F8?</summary>
        <p>F8 går gjennom hvordan videresending, stans og prediksjon fungerer i detalj, og hvordan de påvirker ytelsen. Presise avbrudd er også i F8.</p>
      </details>
    </div>
  );
}

// ---- Oversikten ----

export function OversiktF7() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen handler om samlebåndsprosessoren med fem steg. Den er den vanligste arkitekturen i dag, og den gir høy ytelse med lite ekstra maskinvare.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Der i forelesningen</th><th>Eksamen</th></tr></thead>
        <tbody>
          <tr><td>T5.1 Fordeler og ulemper sammenlignet med flersykel og enkeltsyklus</td><td>Tema 7.1</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.1 Oppstartskostnad og balanse mellom steg</td><td>Tema 7.1, 7.3 og 7.5</td><td>22K 1 (klokkeperiode)</td></tr>
          <tr><td>T5.1 Avhengigheter, og de tre hovedgruppene av farer</td><td>Tema 7.6</td><td>K24 3.2, 23D 4a</td></tr>
          <tr><td>T5.1 Mikroarkitekturen til 5-stegs samlebåndet</td><td>Tema 7.2</td><td>Ikke eget spørsmål</td></tr>
          <tr><td>T5.1 Hvordan kontroll implementeres i samlebåndet</td><td>Tema 7.4</td><td>D25 6.1–6.2</td></tr>
          <tr><td>T5.1 Sykler, klokkeperiode og CPI for et samlebånd</td><td>Tema 7.3 og 7.5</td><td>K25 3.1, 22K 1</td></tr>
          <tr><td>T5.1 De fire strategiene for å løse farer</td><td>Tema 7.6, punkt 3 (grunnprinsipp)</td><td>Videresending og stans i F8</td></tr>
        </tbody>
      </table>
      <p className="t4160-merk">
        Videresending, stans og prediksjon, og oppgavene som bruker dem, står i F8. Læreboken dekker kapittel 4.6 og 4.7 her. Datastien følger figur 4.43 og eksamensfiguren, uten videresendingsmultipleksere, som hører til F8.
      </p>
    </div>
  );
}
