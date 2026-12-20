import { KunnskapsTag } from "../shared/innhold";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { type ReactNode, useState } from "react";
import { Figur } from "../shared/innhold";
import { EksamenD23Avhengigheter, EksamenD25Forklaring, EksamenD25Kontroll, EksamenK22Klokke, EksamenK24Avhengigheter, EksamenK25Sykler, ProvSelvSamleband } from "./lec7-eksamen";
import { FigurDatastiEnkel, FigurFarer, FigurKontrollord, FigurStegRekke, FigurTidSammenligning, StegBrikke } from "./lec7-visuelt";
import { SimKontrollord, SimSammenligning, SimSamleband, SimYtelse } from "./lec7-sim";
import { PROGRAM, STEG, samlebandSykler, stegVed, type Steg } from "./lec7-logikk";
import { Klokkeoversikt, type KlokkeRad, type KlokkeSteg } from "../shared/klokkesyklus";

// Forelesning 7: samlebåndsprosessoren med fem steg. Eksamen styrer innholdet, og figurene og simuleringene
// forklarer hvert steg. Rollefargene er de samme som i forelesning 3 til 6, og hvert steg har sin egen farge.

function Mal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad">{children}</div>;
}

// Et kort med nummer og tittel, samme oppsett som i forelesning 2 til 5.
function Kort({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">{nr}</span>
        <span className="t4160-m10-tittel">{tittel}</span>
      </div>
      {children}
    </div>
  );
}

// Nummererte steg, med det samme oppsettet som i kortene i forelesning 3 til 5.
function Stegliste({ children }: { children: ReactNode }) {
  return <ol className="t4160-m10-steg">{children}</ol>;
}

// Eksempelet for klokkesyklustabellen: de tre instruksjonene i PROGRAM.kontroll, med registerverdiene som gjør mellomregningene synlige.
const EKSEMPEL = PROGRAM.kontroll;
const EKSEMPEL_VERDI: Record<Steg, string>[] = [
  { IF: "Henter instruksjonen", ID: "Leser x1 = 5 og x2 = 7", EX: "ALU: 5 + 7 = 12", MEM: "Gjør ingenting", WB: "Skriver 12 til x3" },
  { IF: "Henter instruksjonen", ID: "Leser x4 = 100, og immediate = 16", EX: "ALU: 100 + 16 = 116, som er adressen", MEM: "Leser minneadressen 116, og får 42", WB: "Skriver 42 til x5" },
  { IF: "Henter instruksjonen", ID: "Leser x7 = 3 og x8 = 4", EX: "ALU: 3 − 4 = −1, så Zero = 0", MEM: "Zero = 0, så hoppet tas ikke", WB: "Gjør ingenting" },
];

// Samme oversikt som i resten av TDT4160: instruksjonene nedover, klokkesyklusene bortover, og hver celle viser steget.
const KLOKKE_STEG: Record<Steg, KlokkeSteg> = { IF: "I", ID: "D", EX: "E", MEM: "M", WB: "W" };
const KLOKKE_RADER: KlokkeRad[] = EKSEMPEL.map((ins, i) => ({
  navn: `I${i + 1}`,
  tekst: ins.tekst,
  k: i,
  celler: Array.from({ length: samlebandSykler(EKSEMPEL.length) }, (_, c) => ({ c: c + 1, s: stegVed(i, c + 1) })).flatMap(({ c, s }) => (s ? [{ c, s: KLOKKE_STEG[s] }] : [])),
}));

// Klokkesyklustabellen med alle syklene synlige. Den valgte sykelen er markert, og fremtidige sykler er nedtonet.
function KlokkeTabell() {
  const sykler = samlebandSykler(EKSEMPEL.length);
  const [valgt, setValgt] = useState(1);
  const aktive = EKSEMPEL.map((_, i) => ({ i, steg: stegVed(i, valgt) })).filter((x): x is { i: number; steg: Steg } => x.steg !== null);

  return (
    <div className="t4160-f7-klokke">
      <div className="t4160-f7-klokke-knapper">
        <button type="button" className="t4160-knapp" onClick={() => setValgt(c => Math.max(1, c - 1))} disabled={valgt <= 1}>Forrige</button>
        <button type="button" className="t4160-knapp" onClick={() => setValgt(c => Math.min(sykler, c + 1))} disabled={valgt >= sykler}>Neste</button>
        <button type="button" className="t4160-knapp" onClick={() => setValgt(1)} disabled={valgt <= 1}>Nullstill</button>
        <span className="t4160-knapp-etikett">Sykel {valgt} av {sykler}</span>
      </div>
      <div className="t4160-f7-scroll">
        <Klokkeoversikt rader={KLOKKE_RADER} sykler={sykler} aktiv={valgt} tittel="Klokkesyklustabell for tre instruksjoner" />
      </div>
      <ul className="t4160-f7-stegliste" aria-live="polite">
        {aktive.map(({ i, steg }) => (
          <li key={i}><StegBrikke steg={steg} /> <span><strong>I{i + 1}</strong>: {EKSEMPEL_VERDI[i][steg]}</span></li>
        ))}
      </ul>
    </div>
  );
}

// ---- Tema 7.1: Samlebånd og ytelse ----

export function Tema71() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Flersykelprosessoren gjør én instruksjon ferdig før den neste starter. Samlebåndet lar de fem stegene jobbe med ulike instruksjoner samtidig.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: fordeler og ulemper sammenlignet med enkeltsyklus og flersykel</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: oppstartskostnad og balanse</span>
      </Mal>

      <Kort nr={1} tittel="Hvorfor samlebånd?">
        <p><strong>Klesvask:</strong> vaske, tørke og brette én haug av gangen tar tid. Med samlebånd begynner du å vaske neste haug mens den første tørkes. Etter oppstarten blir én haug ferdig i hver periode.</p>
        <p>I flersykelprosessoren står de fleste enhetene ubrukt i de fleste syklene. Samlebåndet bruker dem hele tiden, fordi de fem stegene jobber med ulike instruksjoner samtidig.</p>
      </Kort>

      <Kort nr={2} tittel="Tre prosessorer, samme program">
        <Figur tekst="Tre instruksjoner: enkeltsyklus bruker 800 ps per instruksjon (lw). Samlebåndet starter den neste instruksjonen før den forrige er ferdig.">
          <FigurTidSammenligning />
        </Figur>
        <SimSammenligning />
      </Kort>

      <Kort nr={3} tittel="Fordeler og ulemper">
        <ul>
          <li><strong>Enkeltsyklus:</strong> enkel å bygge, men klokkeperioden må romme den lengste instruksjonen, og de andre venter.</li>
          <li><strong>Flersykel:</strong> kort klokkeperiode og gjenbruk av enheter, men én instruksjon av gangen gir dårlig ytelse.</li>
          <li><strong>Samlebånd:</strong> én instruksjon fullføres per klokkesyklus når samlebåndet er fullt, men det koster ekstra samlebåndsregistre og gir farer.</li>
        </ul>
      </Kort>

      <Kort nr={4} tittel="Oppstart og balanse">
        <p>Klokkeperioden er det tregeste steget. Er stegene like lange, blir speedupen nær antall steg. Er de ulike, blir speedupen mindre.</p>
        <p>Med 800 ps i enkeltsyklus og fem like lange steg: 800 ps / 5 = 160 ps, altså ideelt 5 ganger raskere. Stegene i forelesningen har 200 ps som lengste steg, så speedupen blir 800 / 200 = 4.</p>
      </Kort>

      <Kort nr={5} tittel="Oppstartskostnad: n − 1 sykler ekstra">
        <p>Det tar n − 1 sykler å fylle et n-stegs samlebånd. Deretter blir én instruksjon ferdig per sykel. Antall sykler blir derfor antall instruksjoner pluss n − 1.</p>
        <div className="t4160-regning">
          <div className="t4160-regning-linje">5 steg, 96 instruksjoner: 96 + 4 = 100 sykler</div>
          <div className="t4160-regning-linje">10 steg, 91 instruksjoner: 91 + 9 = 100 sykler</div>
          <div className="t4160-regning-linje">10 steg, 991 instruksjoner: 991 + 9 = 1000 sykler</div>
          <div className="t4160-regning-svar">Flere steg gir lengre oppstart i sykler. Oppstarten betyr mest for korte programmer.</div>
        </div>
      </Kort>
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

      <Kort nr={1} tittel="De fem stegene">
        <Figur tekst="De fem stegene i rekke. Stegfargene er faste i hele forelesningen, og registeret mellom to steg holder verdiene for det neste steget.">
          <FigurStegRekke />
        </Figur>
        <ul className="t4160-f7-stegliste">
          {STEG.map(s => <li key={s}><StegBrikke steg={s} /> {stegBeskrivelse(s)}</li>)}
        </ul>
      </Kort>

      <Kort nr={2} tittel="Hva registrene holder">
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
      </Kort>

      <Kort nr={3} tittel="Samlebåndet i én figur">
        <p>Enkel tegning først: fem steg, og ett register mellom hvert av dem. Den fullstendige datastien kommer i tema 7.3.</p>
        <Figur tekst="De fem stegene med programmet add, lw og beq ved sykel 3. Det aktive steget får sin farge.">
          <FigurDatastiEnkel program={PROGRAM.kontroll} sykel={3} />
        </Figur>
        <details className="t4160-utvidelse lec-fold">
          <summary>Hvorfor skriver registerfila i første halvdel av sykelen?</summary>
          <p>Registerfila skriver i første halvdel og leser i andre halvdel av sykelen. Da kan en instruksjon i ID lese en verdi som WB skriver i samme sykel. Det er grunnen til at en avhengighet med avstand 3 ikke er en fare i denne designen.</p>
        </details>
      </Kort>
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

// ---- Tema 7.3: Klokkesyklustabellen og datastien ----

export function Tema73() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">Klokkesyklustabellen viser hvilket steg hver instruksjon er i, sykel for sykel. Datastien viser samme sykel med multiplekserne og samlebåndsregistrene.</p>
      <Mal>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: lage en klokkesyklustabell for en sekvens uten farer</span>
        <span className="t4160-kt t4160-kt-maa">Må kunne selv: n + 4 sykler for n instruksjoner</span>
      </Mal>

      <Kort nr={1} tittel="Slik fyller du ut tabellen">
        <Stegliste>
          <li><span className="t4160-steg-nr">1</span>Skriv IF for den første instruksjonen i sykel 1.</li>
          <li><span className="t4160-steg-nr">2</span>Hver sykel flytter du alle instruksjonene ett steg til høyre, og den nye instruksjonen starter i IF.</li>
          <li><span className="t4160-steg-nr">3</span>Stopp når den siste instruksjonen er i WB. Antall kolonner er antall sykler.</li>
        </Stegliste>
      </Kort>

      <Kort nr={2} tittel="Klokkesyklustabellen med registerverdier">
        <p>Programmet er add, lw og beq fra oppsettet. Velg sykel. Hele tabellen er synlig, den valgte sykelen er markert, og det som ligger fram i tid er nedtonet.</p>
        <KlokkeTabell />
      </Kort>

      <Kort nr={3} tittel="Hvorfor n + 4, også når n er mindre enn 5?">
        <p>Den første instruksjonen trenger alle fem stegene, altså 5 sykler. Hver nye instruksjon starter én sykel etter den forrige, og er ferdig én sykel etter den. Hver instruksjon legger altså til nøyaktig én sykel.</p>
        <p className="t4160-f7-formel">5 + (n − 1) = n + 4</p>
        <p>Det gjelder også for få instruksjoner. Tre instruksjoner gir 3 + 4 = 7 sykler, selv om samlebåndet aldri er helt fullt.</p>
        <p className="t4160-merk">Full flyt, der alle fem stegene er i bruk samtidig, er først mulig når n er minst 5. Den varer da n − 4 sykler.</p>
      </Kort>

      <Kort nr={4} tittel="Datastien og simuleringen">
        <p>Velg program i simuleringen, og se hvilke steg som er i bruk i hver sykel. Samlebåndsregistrene viser instruksjonene videre til neste steg.</p>
        <SimSamleband />
        <details className="t4160-utvidelse lec-fold">
          <summary>Hva betyr multiplekserne og signalene?</summary>
          <ul>
            <li><strong>PCSrc:</strong> velger neste PC. 0 gir PC+4, og 1 gir hoppadressen fra EX/MEM, når grenen er tatt.</li>
            <li><strong>ALUSrc:</strong> velger andre ALU-input. 0 gir registerverdien, og 1 gir immediate-verdien.</li>
            <li><strong>MemtoReg:</strong> velger verdien som skrives til registeret. 0 gir ALU-resultatet, og 1 gir verdien fra minnet.</li>
            <li><strong>RegWrite, MemRead, MemWrite og Branch:</strong> styrer om registeret, minnet eller hoppet brukes i det steget.</li>
          </ul>
          <p>Samlebåndsregistrene holder signalene som de neste stegene trenger. Det er derfor registrene viser færre signaler nedover.</p>
        </details>
      </Kort>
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

      <Kort nr={1} tittel="Kontrollordet følger instruksjonen">
        <p>Velg en instruksjonstype og et register. Signalene som er brukt, er nedtonet. De som gjenstår, følger instruksjonen videre.</p>
        <SimKontrollord />
      </Kort>

      <Kort nr={2} tittel="Hvor verdiene kommer fra">
        <ul className="t4160-f7-prov" style={{ listStyle: "none", padding: 0 }}>
          {[
            ["Kontrollsignalene", "Opcode-feltet i instruksjonen, dekodet av kontrollenheten", "Lages i ID, og sendes videre i registrene"],
            ["Registerverdiene rs1 og rs2", "Registerfila, lest i ID", "EX (ALU), og MEM for sw"],
            ["Immediate-verdien", "Instruksjonsbitene, utvidet av Imm Gen i ID", "EX (ALU), eller adressen i MEM"],
            ["ALUOp", "Kontrollenheten, ut fra opcode", "EX, der ALU-kontrollen velger operasjonen"],
            ["MemRead, MemWrite og Branch", "Kontrollenheten i ID", "MEM"],
            ["MemtoReg og RegWrite", "Kontrollenheten i ID", "WB"],
          ].map(([verdi, kommerFra, brukesI]) => (
            <li key={verdi} className="t4160-f7-oppgave">
              <strong>{verdi}</strong>
              <div>Kommer fra: {kommerFra}</div>
              <div>Brukes i: {brukesI}</div>
            </li>
          ))}
        </ul>
      </Kort>

      <Kort nr={3} tittel="Eksamen: kontrollsignaler i en klokkesyklus">
        <EksamenD25Kontroll />
        <EksamenD25Forklaring />
      </Kort>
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

      <Kort nr={1} tittel="Regn for hånd: tre instruksjoner">
        <Stegliste>
          <li><strong>Enkeltsyklus:</strong> klokkeperioden må romme lw, som er 800 ps. Tid = 3 · 800 ps = 2 400 ps.</li>
          <li><strong>Samlebånd:</strong> sykler = 3 + 4 = 7. Klokkeperioden er 200 ps. Tid = 7 · 200 ps = 1 400 ps.</li>
          <li><strong>Speedup:</strong> 2 400 / 1 400 ≈ 1,7.</li>
          <li><strong>CPI:</strong> 7 / 3 ≈ 2,3. Den går mot 1 jo flere instruksjoner programmet har.</li>
        </Stegliste>
      </Kort>

      <Kort nr={2} tittel="Regn for hånd: 100 instruksjoner">
        <Stegliste>
          <li><strong>Enkeltsyklus:</strong> tid = 100 · 800 ps = 80 000 ps.</li>
          <li><strong>Samlebånd:</strong> sykler = 100 + 4 = 104. Tid = 104 · 200 ps = 20 800 ps.</li>
          <li><strong>Speedup:</strong> 80 000 / 20 800 ≈ 3,8. Den nærmer seg 4 når n blir stor.</li>
        </Stegliste>
      </Kort>

      <Kort nr={3} tittel="Simulering og eksamensoppgaver">
        <SimYtelse />
        <EksamenK22Klokke />
        <EksamenK25Sykler />
        <ProvSelvSamleband />
      </Kort>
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

      <Kort nr={1} tittel="De tre hovedgruppene">
        <Figur tekst="Strukturfare, datafare og kontrollfare. Hver er tegnet som den konkrete situasjonen den oppstår i.">
          <FigurFarer />
        </Figur>
        <ul>
          <li><strong>Strukturfare:</strong> to instruksjoner trenger samme enhet i samme sykel.</li>
          <li><strong>Datafare:</strong> en instruksjon leser et register før en tidligere instruksjon har skrevet det.</li>
          <li><strong>Kontrollfare:</strong> vi vet ikke hvilken instruksjon som skal hentes før et hopp er avgjort.</li>
        </ul>
      </Kort>

      <Kort nr={2} tittel="Et lite eksempel">
        <p>Programmet addi t1, x0, 17 · addi t2, x0, 13 · add s0, t1, t2 gir feil svar på samlebåndet. add er i ID i sykel 4, men addi skriver t1 først i WB i sykel 5. Den leser derfor den gamle verdien. Samme problem gjelder t2, som skrives i sykel 6.</p>
      </Kort>

      <Kort nr={3} tittel="De fire strategiene">
        <ul>
          <li><strong>Unngåelse:</strong> maskinvaren er bygd slik at to instruksjoner ikke trenger samme enhet i samme sykel. Eksempel: registerfila kan lese to registre og skrive ett i samme sykel.</li>
          <li><strong>Videresending:</strong> resultatet sendes direkte til instruksjonen som trenger det, før det er skrevet til registeret.</li>
          <li><strong>Stans:</strong> samlebåndet holder igjen og setter inn en boble når videresending ikke er nok.</li>
          <li><strong>Prediksjon:</strong> prosessoren gjetter utfallet av et hopp, og rydder opp hvis gjetningen er feil.</li>
        </ul>
      </Kort>

      <Kort nr={4} tittel="Eksamen: avhengigheter">
        <EksamenK24Avhengigheter />
        <EksamenD23Avhengigheter />
        <details className="t4160-utvidelse lec-fold">
          <summary>Hva løses i F8?</summary>
          <p>F8 går gjennom hvordan videresending, stans og prediksjon fungerer i detalj, og hvordan de påvirker ytelsen. Presise avbrudd er også i F8.</p>
        </details>
      </Kort>
    </div>
  );
}

// ---- Oversikten ----

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF7() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f7`}
      intro={<p>Forelesningen handler om samlebåndsprosessoren med fem steg. Den gir høy ytelse med lite ekstra maskinvare, og den er grunnlaget for det neste temaet om farer.</p>}
      seksjoner={[
        {
          id: 1,
          label: "5.1",
          title: "Samlebånd og ytelse",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Samlebåndet starter en ny instruksjon før den forrige er ferdig. Den enkelte instruksjonen blir ikke raskere, men det kommer en ny ferdig hver klokkesyklus.</p>
                  <p>Samlebåndet har oppstartskostnad, og det blir ikke helt likt det ideelle når stegene er ulike.</p>
                </>
              }
              figur={<FigurTidSammenligning />}
            />
          ),
        },
        {
          id: 2,
          label: "5.1",
          title: "De fem stegene og samlebåndsregistrene",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>De fem stegene er IF, ID, EX, MEM og WB. Mellom hvert steg ligger et register som holder verdiene til neste steg.</p>
                  <p>Samlebåndsregistrene gjør at flere instruksjoner kan være aktive samtidig.</p>
                </>
              }
              figur={<FigurStegRekke />}
            />
          ),
        },
        {
          id: 3,
          label: "5.1",
          title: "Tidsdiagrammet: oppstart og tømming",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Tidsdiagrammet viser hvilket steg hver instruksjon er i, til hver klokkesyklus.</p>
                  <p>Det tar noen sykler før samlebåndet er fullt, og noen sykler å tømme det igjen.</p>
                </>
              }
              figur={<KlokkeTabell />}
            />
          ),
        },
        {
          id: 4,
          label: "5.1",
          title: "Kontrollsignaler gjennom samlebåndet",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Kontrollenheten lager hele kontrollordet i ID. Signalene sendes videre i samlebåndsregistrene.</p>
                  <p>Hvert steg bruker bare sin del, og resten følger instruksjonen videre.</p>
                </>
              }
              figur={<FigurKontrollord type="lw" valgt="ID/EX" />}
            />
          ),
        },
        {
          id: 5,
          label: "5.1",
          title: "Klokkeperiode, CPI og speedup",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Klokkeperioden er lengden på det tregeste steget. Samlebåndet med fem steg bruker n + 4 sykler for n instruksjoner.</p>
                  <p>Speedupen fra enkeltsyklus avhenger av hvor like stegene er, og av hvor mange instruksjoner programmet kjører.</p>
                </>
              }
              figur={<OvKjede tittel="Ytelse" steg={["Klokkeperiode: tregeste steg", "Sykler: n + 4", "Speedup: avhenger av balansen"]} />}
            />
          ),
        },
        {
          id: 6,
          label: "5.1",
          title: "Avhengigheter og farer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En avhengighet betyr at en instruksjon trenger resultatet fra en annen. Det blir en fare når samlebåndet ikke kan gjøre det neste steget i tide.</p>
                  <p>Det finnes strukturfarer, datafarer og kontrollfarer.</p>
                </>
              }
              figur={<FigurFarer />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f7}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 4.6–4.9 for T5.1, delt med forelesning 8.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T5.1</strong> (delt med forelesning 8): K26 oppgave 5, K25 oppgave 3, D24 oppgave 4, K24 oppgave 3, D23 oppgave 4, K23 oppgave 4, D22 oppgave 10 og K22 oppgave 10. D26 oppgave 6 er ikke avholdt ennå.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 5</strong> oppgavene 4.16, 4.17, 4.18, 4.22–4.25, 4.27, 4.28.1 og 4.28.2.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
