import { AnnotertFigur, NodeKjede, OriginalFigur, Samlebaand, SeEtter, Verdi, type CelleType, type FigurTrinn } from "../felles/figurer";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { K26Kort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";
import { K26_MINNE, SAMLEBAAND_BASIS, lenketListeSum, samlebaandSykler, ytelsesforbedring } from "./k26-logikk";

// Oppgave 5: assemblyprogram og samlebånd. Verdiene er regnet ut fra funksjonene i eks-logikk.
const START = 0x10000000;
const KJEDE = lenketListeSum(K26_MINNE, START);
const TOTAL = samlebaandSykler(SAMLEBAAND_BASIS);
const OPTIMERT = samlebaandSykler({ ...SAMLEBAAND_BASIS, iterasjonSykler: SAMLEBAAND_BASIS.iterasjonSykler - 1 });
const FORBEDRING = ytelsesforbedring(TOTAL, OPTIMERT);

// Koordinatene for samlebåndsfiguren (1354 × 608). Figuren viser også kodelisten til venstre, og den står urørt.
// Markeringene viser stall i 5.4, videresending etter stallen og hoppet som tømmer IF og ID.
type Punkt = [number, number];
const K26_SAMLEBAAND_TRINN: FigurTrinn[] = [
  {
    tittel: "Stall: L4 (add x8) venter én sykel",
    forklaring: "L4 leser x7 rett etter at L3 (lw) har lest den. Faredeteksjonsenheten holder PC og IF/ID og setter en boble inn i ID/EX.",
    markeringer: [
      { form: "boks", x: 605, y: 24, w: 95, h: 54, farge: F.rod },
      { form: "boks", x: 535, y: 200, w: 25, h: 298, farge: F.rod },
      { form: "boks", x: 797, y: 135, w: 23, h: 57, farge: F.rod },
      { form: "boks", x: 859, y: 118, w: 28, h: 381, farge: F.rod },
      { form: "pil", punkter: [[913, 155], [913, 52], [700, 52]] as Punkt[], farge: F.rod },
      { form: "pil", punkter: [[603, 38], [410, 38], [410, 318]] as Punkt[], farge: F.rod },
      { form: "pil", punkter: [[603, 62], [550, 62], [550, 200]] as Punkt[], farge: F.rod },
      { form: "pil", punkter: [[700, 65], [805, 65], [806, 135]] as Punkt[], farge: F.rod },
    ],
  },
  {
    tittel: "Videresending av x7 etter stallen",
    forklaring: "Nå er lw (L3) i MEM/WB, og x7 er klar. Videresendingsenheten sender verdien inn i ALU, og L4 kan kjøres.",
    markeringer: [
      { form: "boks", x: 1240, y: 186, w: 26, h: 313, farge: F.lilla },
      { form: "boks", x: 1005, y: 500, w: 85, h: 56, farge: F.lilla },
      { form: "boks", x: 971, y: 308, w: 19, h: 70, farge: F.lilla },
      { form: "pil", punkter: [[1253, 499], [1253, 540], [1090, 540]] as Punkt[], farge: F.lilla },
      { form: "pil", punkter: [[1020, 500], [1020, 390], [990, 390], [990, 378]] as Punkt[], farge: F.lilla },
    ],
  },
  {
    tittel: "bne tar hoppet: IF og ID tømmes",
    forklaring: "bne avgjøres i EX. Instruksjonene som er hentet etter bne, er feil, og IF og ID tømmes. Det koster 2 sykler per hopp.",
    markeringer: [
      { form: "boks", x: 859, y: 118, w: 28, h: 381, farge: F.oransje },
      { form: "boks", x: 535, y: 200, w: 25, h: 298, farge: F.oransje },
      { form: "boks", x: 1000, y: 250, w: 80, h: 98, farge: F.oransje },
      { form: "pil", punkter: [[887, 300], [1000, 300]] as Punkt[], farge: F.oransje },
    ],
  },
];

const hex = (adresse: number) => "0x" + adresse.toString(16).padStart(8, "0");

// Klokkesyklene for den første iterasjonen og starten av den andre. Syklus 7 og 8 er feilhentede instruksjoner,
// som tømmes etter hoppet. Den andre iterasjonen starter i syklus 9 og får WB i syklus 13.
const T = 13;
const rad = (start: number, typer: CelleType[]): CelleType[] => {
  const celler: CelleType[] = Array(T).fill("");
  typer.forEach((t, i) => { celler[start - 1 + i] = t; });
  return celler;
};
const SAMLEBAAND_RADER = [
  { navn: "L2 lw x6", celler: rad(1, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "L3 lw x7", celler: rad(2, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "L4 add x8", celler: rad(3, ["IF", "ID", "stall", "EX", "MEM", "WB"]) },
  { navn: "L5 add x5", celler: rad(4, ["IF", "stall", "ID", "EX", "MEM", "WB"]) },
  { navn: "L6 bne x6", celler: rad(6, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "L7 andi (tømmes)", celler: rad(7, ["flush", "flush"]) },
  { navn: "L2 lw x6, iterasjon 2", celler: rad(9, ["IF", "ID", "EX", "MEM", "WB"]) },
];

export function K26Oppgave5() {
  return (
    <OppgaveGruppe sett="K26" nummer={5} tittel="Assembly og samlebånd">
      <OriginalFigur
        fil="eksamen-k26/k26-5-registre-minne.png"
        alt="Tabeller over registerverdier (x5 og x8) og minneinnhold ved start av programmet"
        tekst={<>Registerverdiene og minneverdiene når programmet starter. Tabellene står øverst i oppgaven.</>}
      />
      <AnnotertFigur
        fil="eksamen-k26/k26-5-samlebaand.png"
        alt="Kodelisten L1 til L7 og en samlebåndsprosessor med forwarding og hazard detection"
        tekst={<>Assemblyprogrammet L1 til L7, og samlebåndsarkitekturen. L1 er bare etiketten <code>loop:</code>.</>}
        bredde={1354}
        hoyde={608}
        trinn={K26_SAMLEBAAND_TRINN}
      />
      <p className="eks-merk">
        I denne oppgaven tar vi for oss assemblyprogrammet og samlebåndsarkitekturen over. Tabellene øverst på siden angir de relevante registerverdiene og minneverdiene når assemblyprogrammet starter.
        På tallsvarsoppgavene gir vi 2 poeng for rett svar og 0 poeng for feil svar/ubesvart. Gjør alle nødvendige antagelser i tekstsvarsoppgavene.
      </p>

      <K26Kort
        del="5.1"
        bankId="k26-5.1"
        tittel="Verdien i x8 etter L7"
        poeng={2}
        oppgave={
          <>
            <p>Assemblyprogrammet er ferdig når instruksjonen på linje 7 (L7) er fullført. Hvilken verdi er da lagret i register <em>x8</em>?</p>
            <p><strong>Svar:</strong></p>
          </>
        }
        finne={<p>Verdien i x8 når andi-instruksjonen på L7 er ferdig.</p>}
        kildenote={<>Følger løsningsforslaget. Forklaringen står i 5.2.</>}
        steg={
          <Losning>
            <Steg tittel="Løkka summerer dataverdiene" hvorfor="x8 får en ny verdi bare i add-instruksjonen på L4, og den legger til dataverdien i hver node. Andi på L7 endrer x5, ikke x8.">
              <p>x8 = summen av dataverdiene i nodene som løkka besøker.</p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>42</strong></p>}
      />

      <K26Kort
        del="5.2"
        bankId="k26-5.2"
        tittel="Gå gjennom den lenkede listen"
        poeng={6}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 5.1.</p>
        }
        finne={<p>Hvilke minneadresser løkka besøker, og hvilke dataverdier den legger til x8.</p>}
        kunne={["Hva lw gjør med offset og data", "Slutten på en lenket liste: offset = 0"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt til en figur over nodene, og hvordan x5 flyttes for hver node.</>}
        steg={
          <Losning>
            <Steg tittel="Hva minnet betyr" hvorfor="Minnet er en lenket liste. Hver node har to ord: offset til neste node på adresse +0, og dataverdi på adresse +4. Vi må vite hva tallene betyr før vi kan følge løkka.">
              <NodeKjede noder={KJEDE.besokte.map((b, i) => ({
                adresse: hex(b.adresse),
                offset: String(b.offset),
                data: String(b.data),
                pil: i < KJEDE.besokte.length - 1 ? String(b.offset) : undefined,
              }))} />
              <SeEtter>offset-verdien i hver node. Når offset er 0, er det siste node.</SeEtter>
            </Steg>
            <Steg tittel="Løkka for én node" hvorfor="lw x6 henter offset, lw x7 henter dataverdien, add x8 legger dataverdien til x8, og add x5 flytter x5 til neste node. bne hopper tilbake så lenge offset ≠ 0.">
              <p><Verdi rolle="minne">x6 = offset</Verdi> · <Verdi rolle="minne">x7 = data</Verdi> · <Verdi rolle="mål">x8 += x7</Verdi> · <Verdi rolle="tilstand">x5 += x6</Verdi></p>
            </Steg>
            <Steg tittel="Summer dataverdiene" hvorfor="Hver node gir ett bidrag til x8. Vi legger dem sammen i den rekkefølgen løkka besøker dem.">
              <p>{KJEDE.besokte.map(b => b.data).join(" + ")} = <Verdi rolle="mål">{KJEDE.x8}</Verdi></p>
            </Steg>
            <Steg tittel="Etter løkka" hvorfor="Når offset er 0, hopper ikke bne. andi på L7 endrer bare x5, så x8 forblir 42.">
              <p>x8 = <strong>42</strong></p>
            </Steg>
          </Losning>
        }
        svar={<p>Dataverdiene 16 + 14 + 4 + 8 = <strong>42</strong>. Listen har fire noder, og siste node har offset 0.</p>}
      />

      <K26Kort
        del="5.3"
        bankId="k26-5.3"
        tittel="Antall klokkesykler"
        poeng={2}
        oppgave={
          <>
            <p>Hvor mange klokkesykler tar det å kjøre programmet? Klokkesykel 1 er første gang lw-instruksjonen på L2 er i IF-steget, og alle data er tilgjengelig i nivå-1 hurtigbuffer.</p>
            <p><strong>Svar:</strong> ______ klokkesykler</p>
          </>
        }
        finne={<p>Antall sykler fra første IF til siste WB.</p>}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget godtar andre rimelige antagelser, så lenge de er konsekvent brukt. Forklaringen står i 5.4.</>}
        steg={
          <Losning>
            <Steg tittel="Del opp i faser" hvorfor="Løkka kjøres fire ganger, og hvert hopp som tas koster 2 sykler. I tillegg kommer 4 sykler for å fylle samlebåndet og 1 sykel for andi, som ikke er del av løkka.">
              <p>Total = iterasjoner · sykler per iterasjon + hopp som tas · hoppstraff + fylling og andi</p>
            </Steg>
            <Steg tittel="Sett inn tallene" hvorfor="Formelen gir samme tall som den detaljerte tidslinjen i 5.4. Vi viser begge for å kontrollere hverandre.">
              <p>{SAMLEBAAND_BASIS.iterasjoner} · {SAMLEBAAND_BASIS.iterasjonSykler} + {SAMLEBAAND_BASIS.taken} · {SAMLEBAAND_BASIS.hoppstraff} + ({SAMLEBAAND_BASIS.tomgang} = 4 + 1) = <Verdi rolle="tilstand">{TOTAL}</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>{TOTAL}</strong> klokkesykler</p>}
      />

      <K26Kort
        del="5.4"
        bankId="k26-5.4"
        tittel="Tidslinjen for samlebåndet"
        poeng={6}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 5.3.</p>
        }
        finne={<p>Hvilke instruksjoner som får stall, hopp og tomme sykler, og hvor de skjer.</p>}
        kunne={["Lese-bruk-fare (load-use): stall på én sykel", "Hoppet avgjøres i EX, så IF og ID tømmes"]}
        kildenote={<>
          Følger løsningsforslaget i tallet 35 og i fasene. Vi har avvik i begrunnelsen: løsningsforslaget sier at bne har en fare på x6 som forwarding unit løser.
          Det er ingen fare der. lw x6 er skrevet tilbake i syklus 5, og bne leser x6 først i syklus 7. Svaret blir det samme.
        </>}
        steg={
          <Losning>
            <Steg tittel="Grunnantagelse" hvorfor="Oppgaven spør om tid, så vi må si hvordan minnet oppfører seg. Vi antar at lw og sw bruker én sykel i MEM, fordi alle data er i nivå-1 hurtigbuffer.">
              <p>Ingen hurtigbufferbom. Hver instruksjon bruker én sykel i hvert steg, med mindre noe stopper den.</p>
            </Steg>
            <Steg tittel="Tegn tidslinjen" hvorfor="Først tegner vi alle instruksjonene uten farer. Så legger vi inn stall og hopp der de faktisk oppstår, slik at vi ser hvorfor de skjer.">
              <Samlebaand rader={SAMLEBAAND_RADER} sykler={T} />
              <SeEtter>L4 (add x8) stopper i ID i syklus 5. lw x7 på L3 henter verdien først i MEM i syklus 5, så add kan ikke få den i EX i syklus 5.</SeEtter>
            </Steg>
            <Steg tittel="Stall for lese-bruk-fare" hvorfor="add på L4 bruker x7 rett etter at lw på L3 har hentet den. Dataene er først klare i MEM, og forwarding kan ikke gå tilbake i tid. Derfor stopper add én sykel.">
              <p><Verdi rolle="tilstand">1 sykel stall</Verdi> i iterasjonen.</p>
            </Steg>
            <Steg tittel="Hopp som tas" hvorfor="bne avgjøres i EX (syklus 8). Instruksjonene som ble hentet etter bne, er feil og må tømmes. Det koster to sykler i hver iterasjon der hoppet tas.">
              <p>Tre hopp tas (iterasjon 1 til 3). Fjerde gang faller bne gjennom.</p>
            </Steg>
            <Steg tittel="Oppsummer fasene" hvorfor="Når vi legger sammen fasene, får vi samme tall som formelen i 5.3.">
              <table className="eks-tabell-liten">
                <thead><tr><th scope="col">Fase</th><th scope="col">Sykler</th><th scope="col">Syklus</th></tr></thead>
                <tbody>
                  <tr><td>Samlebåndet fylles</td><td>4</td><td>1–4</td></tr>
                  <tr><td>Iterasjon 1 (L2–L6, med én stall)</td><td>6</td><td>5–10</td></tr>
                  <tr><td>Hoppstraff (bne tas)</td><td>2</td><td>11–12</td></tr>
                  <tr><td>Iterasjon 2</td><td>6</td><td>13–18</td></tr>
                  <tr><td>Hoppstraff (bne tas)</td><td>2</td><td>19–20</td></tr>
                  <tr><td>Iterasjon 3</td><td>6</td><td>21–26</td></tr>
                  <tr><td>Hoppstraff (bne tas)</td><td>2</td><td>27–28</td></tr>
                  <tr><td>Iterasjon 4 (bne tas ikke)</td><td>6</td><td>29–34</td></tr>
                  <tr><td>Siste instruksjon (andi)</td><td>1</td><td>35</td></tr>
                </tbody>
              </table>
              <p>Summen er 4 · 6 + 3 · 2 + 5 = <Verdi rolle="tilstand">{TOTAL}</Verdi> klokkesykler.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Programmet tar <strong>{TOTAL}</strong> klokkesykler: 4 sykler til å fylle samlebåndet, fire iterasjoner à 6, tre hopp à 2 tapte sykler, og 1 sykel til andi.</p>}
      />

      <K26Kort
        del="5.5"
        bankId="k26-5.5"
        tittel="Optimalisering og ytelsesforbedring"
        poeng={6}
        oppgave={
          <p>Foreslå en optimalisering som reduserer kjøretiden. Begrunn hvorfor du mener ytelsen vil øke og estimer ytelsesforbedring i prosent.</p>
        }
        finne={<p>En endring i koden eller maskinen som fjerner en stall eller et hopp, og hvor mye den sparer.</p>}
        kunne={["Ytelsesforbedring = gammel tid / ny tid − 1", "Reduksjon i kjøretid er ikke det samme som ytelsesforbedring"]}
        kildenote={<>Følger løsningsforslaget. Vi har valgt én optimalisering, som oppgaven ber om. Løsningsforslaget godtar alle godt begrunnede forslag.</>}
        steg={
          <Losning>
            <Steg tittel="Finn stallen" hvorfor="Stallen kommer fordi add x8 (L4) leser x7 rett etter lw x7 (L3). Hvis vi kan få en uavhengig instruksjon mellom dem, forsvinner stallen.">
              <p>add x5 (L5) bruker x5 og x6, ikke x7. Den kan flyttes opp.</p>
            </Steg>
            <Steg tittel="Bytt rekkefølgen på L4 og L5" hvorfor="Nå er det to instruksjoner mellom lw x7 og add x8. Lesingen av x7 skjer to sykler etter lw, så dataene er klare uten stall.">
              <pre className="eks-kode">{`loop: lw   x6, 0(x5)
      lw   x7, 4(x5)
      add  x5, x5, x6
      add  x8, x8, x7
      bne  x6, x0, loop
      andi x5, x5, 0x800`}</pre>
            </Steg>
            <Steg tittel="Ny kjøretid" hvorfor="Stallen var én sykel per iterasjon. Med fire iterasjoner sparer vi fire sykler.">
              <p><Verdi rolle="tilstand">{TOTAL} − 4 = {OPTIMERT} sykler</Verdi></p>
            </Steg>
            <Steg tittel="Ytelsesforbedring" hvorfor="Ytelsesforbedring måler forholdet mellom gammel og ny tid. Det er ikke den samme prosenten som reduksjonen i tid.">
              <p>({TOTAL} / {OPTIMERT}) − 1 = {(TOTAL / OPTIMERT).toFixed(3)} − 1 = <Verdi rolle="verdi">{FORBEDRING.toFixed(1).replace(".", ",")} %</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <>
            <p>Bytt rekkefølgen på L4 og L5. Det fjerner stallen i alle fire iterasjonene, så kjøretiden går fra {TOTAL} til {OPTIMERT} sykler. Ytelsen øker med ca. <strong>{FORBEDRING.toFixed(1).replace(".", ",")} %</strong>.</p>
            <Svarliste rader={[
              { felt: "ny kjøretid", verdi: `${OPTIMERT} sykler` },
              { felt: "ytelsesforbedring", verdi: `${FORBEDRING.toFixed(1).replace(".", ",")} %` },
            ]} />
          </>
        }
      />
    </OppgaveGruppe>
  );
}
