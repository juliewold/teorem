import { useState, type ReactNode } from "react";
import { Eksamenskort, LosningSteg, Steg, Tall } from "../shared/eksamenskort";
import { KunnskapsTag } from "../shared/innhold";
import { FigurAbstraksjon, FigurBitByteOrd, FigurFemKomponenter, FigurInnUt, FigurInstruksjonssyklus, FigurLagretProgram, FigurPrefiks, FigurProduksjon, FigurTransistor } from "./lec1-figurer";
import { FigurAdressefelt, FigurMaskintyper, IdeAbstraksjon, IdeHierarki, IdeParallell, IdePrediksjon, IdeRedundans, IdeSamleband, IdeVanligTilfelle } from "./lec1-visuelt";

// Forelesning 1 (lysark: tdt4160-f1-intro.pdf). Tema 1.1 følger kapittel 1.1–1.2 og tema 1.2 følger kapittel 1.3–1.5.
// Figurene er en del av undervisningen. Eksamenskortene følger samme struktur som i de andre forelesningene:
// oppgave, hva skal vi finne, løsning og det du kan skrive på eksamen.

type Boksvariant = "tips" | "pensum" | "ikke-pensum" | "eksamen";

function Boks({ tittel, children, variant = "tips" }: { tittel: string; children: ReactNode; variant?: Boksvariant }) {
  return (
    <aside className={`t4160-boks t4160-boks-${variant}`}>
      <strong>{tittel}</strong>
      <div>{children}</div>
    </aside>
  );
}

function Svar({ sporsmal, children }: { sporsmal: string; children: ReactNode }) {
  return (
    <details className="t4160-svar">
      <summary>{sporsmal}</summary>
      <div>{children}</div>
    </details>
  );
}

// Figur med valgfri bildetekst. Teksten brukes bare når figuren trenger en forklaring som ikke står i selve figuren.
function Figur({ children, tekst }: { children: ReactNode; tekst?: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      {tekst && <figcaption>{tekst}</figcaption>}
    </figure>
  );
}

// Enheter omregnet til byte. 10-er-potenser (KB, GB) og 2-er-potenser (KiB, GiB) skilles tydelig.
const ENHET_BYTE = { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 2 ** 10, MiB: 2 ** 20, GiB: 2 ** 30, TiB: 2 ** 40 } as const;
type Enhet = keyof typeof ENHET_BYTE;

// Tall under 1 får flere desimaler, slik at små verdier (for eksempel 256 KiB i GiB) ikke vises som 0.
function formatTall(n: number): string {
  const desimaler = n !== 0 && Math.abs(n) < 1 ? 6 : 2;
  return n.toLocaleString("nb-NO", { maximumFractionDigits: desimaler });
}

// Interaktiv omregning: skriv inn en størrelse og velg enhet. Resultatet vises i byte og i de vanligste enhetene.
function PrefiksKonverter() {
  const [verdi, setVerdi] = useState("4");
  const [enhet, setEnhet] = useState<Enhet>("GiB");
  const tall = Number(verdi.replace(",", "."));
  const gyldig = verdi.trim() !== "" && Number.isFinite(tall) && tall >= 0;
  const byte = gyldig ? tall * ENHET_BYTE[enhet] : NaN;

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <label>
          Størrelse
          <input type="text" inputMode="decimal" value={verdi} onChange={event => setVerdi(event.target.value)} />
        </label>
        <label>
          Enhet
          <select value={enhet} onChange={event => setEnhet(event.target.value as Enhet)}>
            {(Object.keys(ENHET_BYTE) as Enhet[]).map(navn => <option key={navn} value={navn}>{navn}</option>)}
          </select>
        </label>
      </div>
      {gyldig ? (
        <ul>
          <li>{formatTall(tall)} {enhet} = <strong>{formatTall(byte)} byte</strong></li>
          <li>= {formatTall(byte / ENHET_BYTE.KiB)} KiB</li>
          <li>= {formatTall(byte / ENHET_BYTE.GiB)} GiB</li>
          <li>= {formatTall(byte / ENHET_BYTE.GB)} GB</li>
        </ul>
      ) : (
        <p>Skriv inn et tall som er større enn eller lik null.</p>
      )}
    </div>
  );
}

// De sju ideene med én liten illustrasjon hver. Rekkefølgen er den samme som i lysarkene.
const SYV_IDEER: Array<{ navn: string; tekst: string; figur: ReactNode }> = [
  { navn: "Abstraksjon", tekst: "Skjul detaljer i lag. Hvert lag trenger bare grensesnittet til laget under.", figur: <IdeAbstraksjon /> },
  { navn: "Gjør det vanlige raskt", tekst: "Optimaliser det som skjer oftest. Det sjeldne kan få være tregere.", figur: <IdeVanligTilfelle /> },
  { navn: "Parallellitet", tekst: "Gjør flere ting samtidig, for eksempel med flere prosessorkjerner.", figur: <IdeParallell /> },
  { navn: "Samlebånd", tekst: "Del arbeidet i steg, slik at flere oppgaver er i gang samtidig.", figur: <IdeSamleband /> },
  { navn: "Prediksjon", tekst: "Gjett hva som skjer neste. Rett opp hvis gjetningen var feil.", figur: <IdePrediksjon /> },
  { navn: "Minnehierarki", tekst: "Små og raske minner nær prosessoren, store og trege lenger unna.", figur: <IdeHierarki /> },
  { navn: "Redundans", tekst: "Ha reserve, så systemet virker selv om en del feiler.", figur: <IdeRedundans /> },
];

// ---------- Tema 1.1: Datamaskintyper og de sju store ideene ----------

export function Tema11() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Datamaskiner er ulike</h3>
        <p>En datamaskin tar inn data, utfører et program og gir ut et resultat. Et program er en liste med enkle steg som kalles <strong>instruksjoner</strong>.</p>
        <Figur>
          <FigurInnUt />
        </Figur>
        <p>Datamaskiner finnes i mange størrelser, og de bruker ulikt med energi. Den viktigste egenskapen varierer: batteritid i mobilen, pris i en vaskemaskin, og pålitelighet i en server.</p>
        <Figur>
          <FigurMaskintyper />
        </Figur>
      </section>

      <section>
        <h3>De sju store ideene</h3>
        <p>Nesten alle datamaskiner bygger på de samme sju ideene. Når du ser en oppgave, spør deg selv hvilken idé som brukes.</p>
        <div className="t4160-ideer">
          {SYV_IDEER.map(idé => (
            <article key={idé.navn} className="t4160-ide">
              <div className="t4160-ide-figur">{idé.figur}</div>
              <h4>{idé.navn}</h4>
              <p>{idé.tekst}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3>Prefiks: GB og GiB er ikke det samme</h3>
        <p><strong>Desimale</strong> prefiks er 10-er-potenser: KB, MB, GB. <strong>Binære</strong> prefiks er 2-er-potenser: KiB, MiB, GiB. Samme navn gir ulike tall.</p>
        <Figur>
          <FigurBitByteOrd />
        </Figur>
        <Figur>
          <FigurPrefiks />
        </Figur>
        <p>Regn ut hvor mye større 1 GiB er enn 1 GB. Hvert steg har en grunn.</p>
        <LosningSteg>
          <Steg tittel="1 GB i byte" hvorfor="GB er 10-er-potens, så 1 GB er 10⁹ byte.">
            <p><Tall rolle="verdi">1 000 000 000 byte</Tall></p>
          </Steg>
          <Steg tittel="1 GiB i byte" hvorfor="GiB er 2-er-potens, så 1 GiB er 2³⁰ byte.">
            <p><Tall rolle="kilde">1 073 741 824 byte</Tall></p>
          </Steg>
          <Steg tittel="Forskjellen i byte" hvorfor="Vi vil vite hvor mye ekstra GiB gir sammenlignet med GB.">
            <p><Tall rolle="valg">1 073 741 824 − 1 000 000 000 = 73 741 824 byte</Tall></p>
          </Steg>
          <Steg tittel="Forskjellen som prosent av GB" hvorfor="Prosent viser forskjellen i forhold til utgangspunktet, som er GB.">
            <p><Tall rolle="mål">73 741 824 / 1 000 000 000 ≈ 0,074, altså ca. 7,4 %</Tall></p>
          </Steg>
        </LosningSteg>
        <p>Prøv selv med egne tall:</p>
        <PrefiksKonverter />
      </section>

      <section>
        <h3>Eksamen: enheter og adressebits</h3>
        <p>Tre oppgaver i tidligere eksamener bruker byte og KiB, og de spør om hvilke bit i en adresse som brukes til hva. Bitfeltene har tre navn, og du trenger dem for å løse oppgavene:</p>
        <ul className="t4160-ord">
          <li><strong>Offset:</strong> hvilken byte i blokken.</li>
          <li><strong>Indeks:</strong> hvilken plass i hurtigbufferet blokken havner på.</li>
          <li><strong>Tag:</strong> resten av adressen, som viser hvilken blokk det er.</li>
        </ul>

        <Eksamenskort
          kilde="K25 oppgave 4.2"
          del="Delspørsmål"
          oppgave={<p>Et direktetilordnet hurtigbuffer på 256 KiB har 64 byte blokker. Minneadressene er 32 bit, og minnet er byte-adresserbart. Hvilke bit i adressen brukes til offset, indeks og tag?</p>}
          relevant={["256 KiB", "64 byte per blokk", "32 bit adresser", "byte-adresserbart minne"]}
          ikkeNodvendig={["Tagkapasiteten i oppgave 4.4 er en egen oppgave"]}
          finne={<p>Hvor mange bit som brukes til offset, indeks og tag. Bit 0 er den minst viktige.</p>}
          losning={
            <>
              <LosningSteg>
                <Steg tittel="Offset: hvor mange bit velger byte i blokken?" hvorfor="Hver av de 64 bytene i blokken trenger sin adresse. 2⁶ = 64, så 6 bit er nok.">
                  <p><Tall rolle="kilde">64 byte</Tall> = 2<sup>6</sup>, altså <strong>6 bit offset</strong></p>
                </Steg>
                <Steg tittel="Hvor mange blokker er det?" hvorfor="Vi må vite antall blokker før vi kan telle antall indekser.">
                  <p><Tall rolle="verdi">256 KiB</Tall> = 2<sup>18</sup> byte, og 2<sup>18</sup> / 2<sup>6</sup> = <Tall rolle="mål">2<sup>12</sup> = 4096 blokker</Tall></p>
                </Steg>
                <Steg tittel="Indeks: hvor mange bit velger blokk?" hvorfor="Direktetilordnet betyr at hver indeks peker på én blokk. 2¹² = 4096, så 12 bit.">
                  <p><strong>12 bit indeks</strong></p>
                </Steg>
                <Steg tittel="Tag: resten av adressen" hvorfor="Adressen har 32 bit, og offset og indeks tar 6 + 12. Resten er tag.">
                  <p>32 − 6 − 12 = <Tall rolle="valg">14 bit tag</Tall></p>
                </Steg>
              </LosningSteg>
              <Figur tekst="Bit 0 er til høyre. Offset er 6 bit, indeks er 12 bit og tag er 14 bit.">
                <FigurAdressefelt felt={[
                  { navn: "Tag", bits: 14, rolle: "rs1", område: "bit 18–31" },
                  { navn: "Indeks", bits: 12, rolle: "rd", område: "bit 6–17" },
                  { navn: "Offset", bits: 6, rolle: "imm", område: "bit 0–5" },
                ]} />
              </Figur>
            </>
          }
          svar={
            <>
              <p><strong>Offset: 6 bit</strong> (bit 0–5). <strong>Indeks: 12 bit</strong> (bit 6–17). <strong>Tag: 14 bit</strong> (bit 18–31).</p>
              <p className="t4160-ek-merk">Tag-størrelsen på 14 bit er den samme som i løsningen til K25 oppgave 4.4.</p>
            </>
          }
        />

        <Eksamenskort
          kilde="D25 oppgave 7.1"
          del="Delspørsmål av 7.2"
          oppgave={<p>Et 2-veis settassosiativt hurtigbuffer har kapasitet 256 KiB og blokkstørrelse 128 byte. Minneadressene er 32 bit, og minnet er byte-adresserbart. Hvilke bit i adressen brukes til offset, indeks og tag?</p>}
          relevant={["256 KiB", "128 byte per blokk", "2-veis", "32 bit adresser"]}
          ikkeNodvendig={["Gjennomsnittlig aksesstid i oppgave 7.3 er en egen oppgave"]}
          finne={<p>Hvor mange bit som brukes til offset, indeks og tag. Bit 0 er den minst viktige.</p>}
          losning={
            <>
              <LosningSteg>
                <Steg tittel="Offset: hvor mange bit velger byte i blokken?" hvorfor="Hver av de 128 bytene i blokken trenger sin adresse. 2⁷ = 128, så 7 bit er nok.">
                  <p><Tall rolle="kilde">128 byte</Tall> = 2<sup>7</sup>, altså <strong>7 bit offset</strong></p>
                </Steg>
                <Steg tittel="Hvor mange blokker er det?" hvorfor="Vi må vite antall blokker før vi kan finne antall sett.">
                  <p><Tall rolle="verdi">256 KiB / 128 byte = 2<sup>18</sup> / 2<sup>7</sup></Tall> = <Tall rolle="mål">2<sup>11</sup> = 2048 blokker</Tall></p>
                </Steg>
                <Steg tittel="Indeks: hvor mange bit velger sett?" hvorfor="Med 2 blokker i hvert sett blir det halvparten så mange sett. 2048 / 2 = 1024 = 2¹⁰.">
                  <p><strong>10 bit indeks</strong></p>
                </Steg>
                <Steg tittel="Tag: resten av adressen" hvorfor="Offset og indeks tar 7 + 10 bit. Resten av de 32 bitene er tag.">
                  <p>32 − 7 − 10 = <Tall rolle="valg">15 bit tag</Tall></p>
                </Steg>
              </LosningSteg>
              <Figur tekst="Bit 0 er til høyre. Offset er 7 bit, indeks er 10 bit og tag er 15 bit.">
                <FigurAdressefelt felt={[
                  { navn: "Tag", bits: 15, rolle: "rs1", område: "bit 17–31" },
                  { navn: "Indeks", bits: 10, rolle: "rd", område: "bit 7–16" },
                  { navn: "Offset", bits: 7, rolle: "imm", område: "bit 0–6" },
                ]} />
              </Figur>
            </>
          }
          svar={
            <>
              <p><strong>Offset: 7 bit</strong> (bit 0–6). <strong>Indeks: 10 bit</strong> (bit 7–16). <strong>Tag: 15 bit</strong> (bit 17–31).</p>
              <p className="t4160-ek-merk">Samme bitfelt står i løsningen til oppgave 7.2.</p>
            </>
          }
        />

        <Eksamenskort
          kilde="K26 oppgave 6.3"
          del="Løsningen står i 6.4"
          oppgave={<p>Et to-veis settassosiativt hurtigbuffer har adresseformatet som er gitt i oppgaven. Hvor stort er hurtigbufferet? Svaret skal være i KiB.</p>}
          relevant={["to-veis", "offset: 5 bit", "indeks: 9 bit"]}
          finne={<p>Hvor stor kapasitet hurtigbufferet har, altså hvor mange byte som kan lagres totalt.</p>}
          losning={
            <LosningSteg>
              <Steg tittel="Blokkstørrelse" hvorfor="5 bit offset kan velge mellom 2⁵ = 32 byte i blokken.">
                <p><Tall rolle="kilde">2<sup>5</sup> = 32 byte</Tall></p>
              </Steg>
              <Steg tittel="Antall sett" hvorfor="9 bit indeks gir 2⁹ = 512 valg, og hvert valg er ett sett.">
                <p><Tall rolle="verdi">2<sup>9</sup> = 512 sett</Tall></p>
              </Steg>
              <Steg tittel="Antall blokker" hvorfor="To-veis betyr at hvert sett har to blokker.">
                <p><Tall rolle="valg">512 · 2 = 1024 blokker</Tall></p>
              </Steg>
              <Steg tittel="Størrelse i byte og KiB" hvorfor="1 KiB er 1024 byte, så vi deler på 1024 for å gå fra byte til KiB.">
                <p><Tall rolle="mål">1024 · 32 byte = 32 768 byte = 32 KiB</Tall></p>
              </Steg>
            </LosningSteg>
          }
          svar={
            <>
              <p><strong>32 KiB</strong>: 2⁹ sett · 2 blokker · 32 byte = 32 768 byte = 32 KiB.</p>
              <p className="t4160-ek-merk">Svaret stemmer med løsningen til 6.4. Adresseformatet i oppgaven er ikke gjengitt her, men bitfeltene er de samme som i løsningen.</p>
            </>
          }
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvor mange byte kan en 32-bit adresse peke på? Skriv svaret som 2-er-potens og i GiB.">
          <p>2<sup>32</sup> byte = 4 294 967 296 byte = <strong>4 GiB</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvor mange 64-byte blokker får plass i 256 KiB?">
          <p>256 KiB = 2<sup>18</sup> byte, og 2<sup>18</sup> / 2<sup>6</sup> = 2<sup>12</sup> = <strong>4096 blokker</strong>. Samme regnemåte som K25 oppgave 4.2.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.1" variant="tips">
          <ul>
            <li>Datamaskintypene varierer mye i energibruk, og hver type har sin viktigste egenskap.</li>
            <li>GB er 10-er-potenser og GiB er 2-er-potenser. Regn alltid om til byte først.</li>
            <li>I adresseoppgaver deles adressen i offset, indeks og tag. Antall bit følger av blokkstørrelse og antall blokker.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 1.2: Under overflaten ----------

export function Tema12() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Fra programmet ditt til maskinvaren</h3>
        <p>Programmet du skriver, går gjennom flere lag før det kjøres på maskinvaren. Kompilatoren oversetter høynivåkoden til maskinkode. Operativsystemet håndterer inn- og utdata og fordeler minnet mellom programmene.</p>
        <Figur>
          <FigurAbstraksjon />
        </Figur>
      </section>

      <section>
        <h3>De fem hovedkomponentene</h3>
        <p>Prosessoren består av kontrollenheten og datastien. Minnet og inn- og utdata er koblet til prosessoren.</p>
        <Figur>
          <FigurFemKomponenter />
        </Figur>
      </section>

      <section>
        <h3>Prinsippet om lagrede program</h3>
        <p>Instruksjoner og data ligger i samme minne. Derfor kan et program lagres som en fil og kjøres på en annen maskin med samme instruksjonssett.</p>
        <Figur>
          <FigurLagretProgram />
        </Figur>
        <Figur>
          <FigurInstruksjonssyklus />
        </Figur>
      </section>

      <section>
        <h3>Transistorer og integrerte kretser</h3>
        <p>En <strong>transistor</strong> er en strømstyrt bryter. Den er av eller på, og det er nok for å bygge logiske kretser.</p>
        <Figur>
          <FigurTransistor />
        </Figur>
        <p>En <strong>integrert krets</strong> er en brikke med mange transistorer, laget av silisium. Den lages i mange steg.</p>
        <Figur>
          <FigurProduksjon />
        </Figur>
      </section>

      <section>
        <h3>Eksamen: kontrollsignaler</h3>
        <Eksamenskort
          kilde="K25 oppgave 2.2"
          oppgave={<p>Forklar hvordan kontrollsignalene du har oppgitt, fører til at <code>sub x3, x1, x2</code> utføres korrekt.</p>}
          relevant={["instruksjonen sub x3, x1, x2", "kontrollsignalene fra oppgave 2.1"]}
          finne={<p>Hva som skjer i datastien, steg for steg, fra instruksjonen hentes til resultatet er skrevet i x3.</p>}
          losning={
            <LosningSteg>
              <Steg tittel="Hent instruksjonen" hvorfor="Prosessoren må først vite hva som skal gjøres. PC peker på adressen.">
                <p>PC gir adressen, og instruksjonen hentes fra minnet.</p>
              </Steg>
              <Steg tittel="Les registrene" hvorfor="Subtraksjonen trenger to tall, og de ligger i registrene.">
                <p>Verdiene i x1 og x2 leses fra registerfila.</p>
              </Steg>
              <Steg tittel="Regn i ALU" hvorfor="sub skal bruke to registerverdier, så ALU skal ikke få et tall fra instruksjonen.">
                <p><Tall rolle="valg">ALUSrc = 0</Tall>: ALU får verdien fra x2. ALU trekker fra, altså x1 − x2.</p>
                <p className="t4160-ek-merk">Løsningsforslaget skriver «legges sammen». For sub skal ALU trekke fra.</p>
              </Steg>
              <Steg tittel="Skriv resultatet" hvorfor="Resultatet skal til x3, ikke fra minnet.">
                <p><Tall rolle="valg">MemtoReg = 0</Tall> sender ALU-resultatet til registerfila, og <Tall rolle="mål">RegWrite = 1</Tall> skriver det til x3.</p>
              </Steg>
            </LosningSteg>
          }
          svar={<p>PC henter instruksjonen. x1 og x2 leses fra registerfila. ALUSrc = 0 gir registerverdien til ALU, som regner x1 − x2. MemtoReg = 0 sender resultatet til registerfila, og RegWrite = 1 skriver det til x3.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hvilken komponent tar imot tastetrykk?">
          <p><strong>Inndata.</strong></p>
        </Svar>
        <Svar sporsmal="Hva er forskjellen på kontrollenheten og datastien?">
          <p>Kontrollenheten bestemmer hvilke signaler som er aktive. Datastien utfører beregningene og flytter data.</p>
        </Svar>
        <Svar sporsmal="Hvorfor kan et program kjøres på en annen maskin med samme instruksjonssett?">
          <p>Instruksjonene er tall som prosessoren tolker likt på begge maskinene. Programmet trenger ikke oversettes på nytt.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 1.2" variant="tips">
          <ul>
            <li>Datamaskinen har fem deler: inndata, utdata, minne, kontrollenhet og datasti.</li>
            <li>Instruksjoner og data ligger i samme minne. Prosessoren henter instruksjonen på adressen i PC.</li>
            <li>Kontrollenheten setter signalene, og datastien utfører steget.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Oversikten for forelesningen: hva du skal kunne, kunnskapstyper, eksamen, pensum, forkunnskap, referansearket og øvinger.
export function OversiktF1() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne forelesningen gir deg ordene og tallene du trenger senere i faget. Enhetene (KiB, GiB) og begrepene datasti og kontrollenhet brukes i flere oppgaver.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 1.1:</strong> datamaskintypene, de sju store ideene og omregning mellom prefiksene KB, GB, KiB og GiB.</li>
        <li><strong>Tema 1.2:</strong> hvilke programmer som ligger mellom deg og maskinvaren, de fem hovedkomponentene, prinsippet om lagrede program og hovedtrinnene i kretsproduksjon.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <ul className="t4160-kunnskap-liste">
        <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
        <li><KunnskapsTag type="slaa" /> Det står på referansearket eller i oppgaven. Du må vite hvor.</li>
        <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
      </ul>

      <Boks tittel="Eksamen i denne forelesningen" variant="eksamen">
        <p>Enhetsregning og adressebits brukes i tre hurtigbuffer-oppgaver (K25 4.2, D25 7.1 og K26 6.3). Kontrollsignaler brukes i K25 oppgave 2.2. Eksamenskortene i tema 1.1 og 1.2 viser løsningsmetoden.</p>
      </Boks>

      <Boks tittel="Pensum" variant="pensum">
        <p>Lysarkene har en foreløpig pensumliste: Patterson og Hennessy, kapittel 1.1–1.13, flere kapitler i 2–6 og appendiks A. Øvingene og forelesningene er også pensum. Lysarkene knytter tema 1.1 til kapittel 1.1–1.2 og tema 1.2 til kapittel 1.3–1.5.</p>
      </Boks>

      <Boks tittel="Forkunnskap" variant="tips">
        <p>Du trenger ikke forkunnskap om digital logikk for denne forelesningen. Den kommer i Ekstraforelesning 1 og 2 (E1 og E2), og de trengs for å forstå datastien senere.</p>
      </Boks>

      <h3>Referansearket</h3>
      <p>Du trenger ikke referansearket i denne forelesningen. Finn det nå i Google Disk-mappen «00 Start her»: <strong>RISC-V Reference Card TDT4160</strong>.</p>
      <p>Kortet inneholder registernavnene, pseudoinstruksjonene, instruksjonslisten og bitposisjonene for formatene R, I, S, SB, U og UJ. <strong>Opcode- og funct-verdiene står ikke på kortet.</strong> I K25 står de i en tabell i selve oppgaven (oppgave 1).</p>

      <h3>Øvinger</h3>
      <p>Det er seks teoriøvinger (TØ1–TØ6) og fem praktiske øvinger (PØ1–PØ5). Alle må være godkjent for å gå opp til eksamen. Det er én øving i uke 36–46, og Ø1 er i uke 35. Øvingene leveres i INGInious, og programmene kjøres i Ripes.</p>
    </div>
  );
}
