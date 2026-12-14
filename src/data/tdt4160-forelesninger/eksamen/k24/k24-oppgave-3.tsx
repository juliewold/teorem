import { AnnotertFigur, Samlebaand, SeEtter, Verdi, type CelleType } from "../felles/figurer";
import { samlebaandTrinn, type SamlebaandKoordinater } from "../felles/samlebaand";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K24 oppgave 3: mikroarkitektur. Programmet er gjengitt nøyaktig fra oppgavesettet (side 7).
// Figuren er beskåret fra oppgavesettet. Tidslinjene er våre egne, og de følger løsningsforslagets antagelser.

const PROGRAM = [
  { id: "I1", instruksjon: "addi t1, zero, 8" },
  { id: "I2", instruksjon: "addi t2, t1, 2" },
  { id: "I3", instruksjon: "addi t3, zero,5" },
  { id: "I4", instruksjon: "addi t4, t3, 5" },
  { id: "I5", instruksjon: "add t5, t2, t4" },
];

// Verdiene i registrene etter at programmet er ferdig (3.1). Beregnet trinn for trinn i løsningen.
const REGISTRE = [
  { reg: "t1", verdi: 8, regnes: "0 + 8" },
  { reg: "t2", verdi: 10, regnes: "t1 + 2 = 8 + 2" },
  { reg: "t3", verdi: 5, regnes: "0 + 5" },
  { reg: "t4", verdi: 10, regnes: "t3 + 5 = 5 + 5" },
  { reg: "t5", verdi: 20, regnes: "t2 + t4 = 10 + 10" },
];

// Klokkesyklusene for I1 og I2 uten tiltak (fare) og med tiltak (stall i IF, og videresending).
const T = 8;
const rad = (start: number, typer: CelleType[]): CelleType[] => {
  const celler: CelleType[] = Array(T).fill("");
  typer.forEach((t, i) => { celler[start - 1 + i] = t; });
  return celler;
};
const TIDSLINJE_UTEN_TILTAK = [
  { navn: "I1 addi t1", celler: rad(1, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "I2 addi t2, t1", celler: rad(2, ["IF", "ID", "EX", "MEM", "WB"]) },
];
const TIDSLINJE_MED_STALL = [
  { navn: "I1 addi t1", celler: rad(1, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "I2 addi t2, t1", celler: rad(2, ["stall", "stall", "stall", "ID", "EX", "MEM", "WB"]) },
];
const TIDSLINJE_FORWARDING = [
  { navn: "I1 addi t1", celler: rad(1, ["IF", "ID", "EX", "MEM", "WB"]) },
  { navn: "I2 addi t2, t1", celler: rad(2, ["IF", "ID", "EX", "MEM", "WB"]) },
];

// Koordinatene for K24-figuren (1641 × 724). Stegene er felles, og ligger i felles/samlebaand.ts.
const K24_SAMLEBAAND: SamlebaandKoordinater = {
  bredde: 1641, hoyde: 724,
  pc: { x: 13, y: 313, w: 49, h: 158 }, imem: { x: 120, y: 205, w: 159, h: 375 },
  ifid: { x: 338, y: 68, w: 55, h: 620 }, reg: { x: 445, y: 205, w: 160, h: 375 },
  idex: { x: 660, y: 68, w: 55, h: 625 }, alu: { x: 770, y: 203, w: 190, h: 352 },
  exmem: { x: 1014, y: 68, w: 55, h: 625 }, dmem: { x: 1123, y: 203, w: 159, h: 375 },
  memwb: { x: 1341, y: 68, w: 55, h: 625 }, regWb: { x: 1449, y: 203, w: 160, h: 375 },
  pcTilImem: [[62, 392], [120, 392]], imemTilIfid: [[279, 392], [338, 392]],
  ifidTilReg: [[393, 392], [445, 392]], regTilIdex: [[605, 392], [660, 392]],
  idexTilAlu: [[715, 392], [770, 392]], aluTilExmem: [[960, 392], [1014, 392]],
  exmemTilDmem: [[1069, 392], [1123, 392]], dmemTilMemwb: [[1282, 392], [1341, 392]],
  memwbTilRegWb: [[1396, 392], [1449, 392]],
  videresendingExmem: [[1041, 692], [1041, 715], [865, 715], [865, 555]],
  videresendingMemwb: [[1368, 692], [1368, 706], [900, 706], [900, 555]],
};

export function K24Oppgave3() {
  return (
    <OppgaveGruppe sett="K24" nummer={3} tittel="Mikroarkitektur">
      <AnnotertFigur
        fil="eksamen-k24/k24-3-samlebaand.png"
        bredde={K24_SAMLEBAAND.bredde}
        hoyde={K24_SAMLEBAAND.hoyde}
        trinn={samlebaandTrinn(K24_SAMLEBAAND)}
        alt="Skisse av en samlebåndsarkitektur med fem steg: PC og Instruction Cache, IF/ID, Registers, ID/EX, ALU, EX/MEM, Data Cache, MEM/WB og Registers"
        tekst={<>Samlebåndsarkitekturen fra oppgavesettet. Registerfilen skrives i første halvdel av WB og leses i andre halvdel av ID.</>}
      />

      <table className="eks-tabell-liten">
        <caption>Anta følgende program:</caption>
        <thead><tr><th scope="col">ID</th><th scope="col">Instruksjon</th></tr></thead>
        <tbody>
          {PROGRAM.map(p => <tr key={p.id}><td>{p.id}</td><td><em>{p.instruksjon}</em></td></tr>)}
        </tbody>
      </table>

      <EksamenKort
        sett="K24"
        del="3.1"
        tittel="Registerverdiene"
        poeng={5}
        bankId="k24-3.1"
        oppgave={
          <>
            <p>Hva skal registerverdiene være når programmet har kjørt? Vi gir 1 poeng for korrekt svar og 0 poeng for feil svar.</p>
            <table className="eks-tabell-liten">
              <thead><tr><th scope="col">Register</th><th scope="col">Verdi</th></tr></thead>
              <tbody>
                {REGISTRE.map(r => <tr key={r.reg}><td>{r.reg}</td><td>______</td></tr>)}
              </tbody>
            </table>
          </>
        }
        finne={<p>Verdien i hvert register etter at siste instruksjon er fullført. Instruksjonene utføres i rekkefølge.</p>}
        kunne={["addi: rd = rs1 + konstant", "Register zero er alltid 0"]}
        kildenote={<>Følger løsningsforslaget. Hver verdi er regnet ut fra verdiene som er satt tidligere i programmet.</>}
        steg={
          <Losning>
            <Steg tittel="Start med zero" hvorfor="zero er alltid 0. Det gir oss utgangspunktet for I1 og I3.">
              <p><Verdi rolle="kilde">zero = 0</Verdi></p>
            </Steg>
            {REGISTRE.map(r => (
              <Steg key={r.reg} tittel={`${r.reg} = ${r.verdi}`} hvorfor={`Regnes ut fra ${r.regnes.includes("t") ? "en tidligere satt verdi" : "konstanten og zero"}.`}>
                <p><Verdi rolle="mål">{r.reg} = {r.regnes} = {r.verdi}</Verdi></p>
              </Steg>
            ))}
          </Losning>
        }
        svar={
          <Svarliste rader={REGISTRE.map(r => ({ felt: r.reg, verdi: String(r.verdi) }))} />
        }
      />

      <EksamenKort
        sett="K24"
        del="3.2"
        tittel="Avhengigheter"
        poeng={5}
        bankId="k24-3.2"
        oppgave={<p>Hvilke avhengigheter har programmet?</p>}
        finne={<p>Hvilke instruksjoner som leser et register som en tidligere instruksjon skriver.</p>}
        kunne={["Avhengighet = en instruksjon leser en verdi en tidligere skriver", "Forskjellen mellom avhengighet og fare"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt inn en forklaring på forskjellen mellom avhengighet og fare, siden mange blander dem.</>}
        steg={
          <Losning>
            <Steg tittel="Finn skrive- og leseparene" hvorfor="En avhengighet finnes når en instruksjon leser et register som en tidligere instruksjon skriver. Det er egenskapen ved programmet, ikke ved maskinen.">
              <ul className="eks-liste">
                <li>I2 leser <em>t1</em>, som I1 skriver.</li>
                <li>I4 leser <em>t3</em>, som I3 skriver.</li>
                <li>I5 leser <em>t2</em> (fra I2) og <em>t4</em> (fra I4).</li>
              </ul>
              <SeEtter>I5 er også indirekte avhengig av I1 og I3, fordi I2 og I4 bruker verdiene deres.</SeEtter>
            </Steg>
            <Steg tittel="Avhengighet er ikke fare" hvorfor="En fare er en avhengighet som gir feil resultat på den aktuelle arkitekturen. Det avgjør vi først i 3.3.">
              <p>Avhengigheten finnes uansett arkitektur. Om den blir en fare, avhenger av hvordan samlebåndet er bygget.</p>
            </Steg>
          </Losning>
        }
        svar={
          <ul className="eks-liste">
            <li>I2 er avhengig av I1</li>
            <li>I4 er avhengig av I3</li>
            <li>I5 er avhengig av I2 og I4 (og dermed implisitt av I1 og I3)</li>
          </ul>
        }
      />

      <EksamenKort
        sett="K24"
        del="3.3"
        tittel="Korrekthet"
        poeng={10}
        bankId="k24-3.3"
        oppgave={<p>Hva må man gjøre i samlebåndsarkitekturen for å garantere at programmet uføres korrekt? Gi et eksempel på hvordan løsningen din vil fungere for de to første instruksjonene i programmet.</p>}
        finne={<p>Hva som går galt når I2 leser <em>t1</em> før I1 har skrevet den, og hvordan vi holder I2 igjen.</p>}
        kunne={["Lese-etter-skrive-fare (RAW)", "Stall: holde igjen instruksjoner i IF og ID"]}
        kildenote={<>Følger løsningsforslaget. Vi har laget to tidslinjer: én uten tiltak og én med stall, slik at det er lett å se forskjellen.</>}
        steg={
          <Losning>
            <Steg tittel="Uten tiltak blir svaret feil" hvorfor="I2 leser t1 i ID i syklus 3. I1 skriver først t1 i WB i syklus 5, så I2 får den gamle verdien.">
              <Samlebaand rader={TIDSLINJE_UTEN_TILTAK} sykler={T} />
              <SeEtter>I2 leser t1 i ID i syklus 3, mens I1 først skriver t1 i WB i syklus 5.</SeEtter>
            </Steg>
            <Steg tittel="Hold I2 i IF" hvorfor="Vi holder I2 igjen i IF til t1 er skrevet. Registerfilen skriver i første halvdel av WB og leser i andre halvdel av ID, så I2 kan lese t1 i samme syklus som den skrives.">
              <Samlebaand rader={TIDSLINJE_MED_STALL} sykler={T} />
              <p>I2 står i IF i syklus 2, 3 og 4 (stall), og leser t1 i ID i syklus 5.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Samlebåndet må holde igjen en instruksjon som leser et register som ikke er skrevet ennå. For I1 og I2 holder vi I2 i IF i tre sykler, til I1 har skrevet t1 i WB.</p>}
      />

      <EksamenKort
        sett="K24"
        del="3.4"
        tittel="Bedre ytelse"
        poeng={10}
        bankId="k24-3.4"
        oppgave={<p>Velg en maskinvareteknikk som kan hjelpe samlebåndsarkitekturen over til å oppnå høyere ytelse og forklar kort hvordan den virker. Gi et eksempel på hvordan løsningen din vil fungere for de to første instruksjonene i programmet.</p>}
        finne={<p>Hvor verdien til t1 finnes før den er skrevet til registerfilen, og hvordan vi sender den direkte til EX.</p>}
        kunne={["Videresending (forwarding) fra EX/MEM til EX", "Hvorfor videresending gir ytelse uten stall"]}
        kildenote={<>Følger løsningsforslaget, der videresending er svaret vi er ute etter. Alle godt begrunnede teknikker godtas.</>}
        steg={
          <Losning>
            <Steg tittel="Verdien finnes før den skrives" hvorfor="I1 regner ut t1 i EX i syklus 3. Verdien ligger i EX/MEM-registeret fra og med syklus 4, lenge før den skrives til registerfilen i WB.">
              <p>Verdien er klar i <Verdi rolle="verdi">EX/MEM</Verdi> etter syklus 3, og skrives i WB i syklus 5.</p>
            </Steg>
            <Steg tittel="Videresend til EX" hvorfor="I2 trenger t1 i EX i syklus 4. Videresendingsenheten ser at I2 leser t1, og sender verdien fra EX/MEM direkte inn til ALU, i stedet for verdien som ble lest i ID.">
              <Samlebaand rader={TIDSLINJE_FORWARDING} sykler={T} />
              <SeEtter>I2 kjører uten stall i ID og EX. Verdien fra EX/MEM erstatter verdien som ble lest i ID.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>Videresending sender resultatet fra EX/MEM direkte inn til ALU i EX. I1 og I2 kan da kjøre uten opphold.</p>}
      />
    </OppgaveGruppe>
  );
}
