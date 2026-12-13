import { type ReactNode } from "react";
import { f12Stil, type F12Rolle } from "./lec12-farger";

// Figurene i forelesning 12. Hver figur står ved steget den forklarer. Tekst i SVG får fill og fontSize inline, slik standarden krever.

function Brikke({ rolle, children }: { rolle: F12Rolle; children: ReactNode }) {
  const s = f12Stil(rolle);
  return <span className="t4160-f12-brikke" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>{children}</span>;
}

function Tekst({ x, y, children, anker = "middle", størrelse = 12, farge = "var(--fg)", vekt }: { x: number; y: number; children: ReactNode; anker?: "start" | "middle" | "end"; størrelse?: number; farge?: string; vekt?: number }) {
  return (
    <text x={x} y={y} textAnchor={anker} className="t4160-f12-svgtekst" style={{ fill: farge, fontSize: størrelse, fontWeight: vekt }}>
      {children}
    </text>
  );
}

// Boks i SVG med rollefarge. Fyll og kant kommer fra paletten, og tekst får samme rolles tekstfarge.
function Boks({ x, y, w, h, rolle, children, størrelse = 11 }: { x: number; y: number; w: number; h: number; rolle: F12Rolle; children?: ReactNode; størrelse?: number }) {
  const s = f12Stil(rolle);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} style={{ fill: s.bg, stroke: s.c, strokeWidth: 1.5 }} />
      {children && <Tekst x={x + w / 2} y={y + h / 2 + 4} størrelse={størrelse} farge={s.tekst}>{children}</Tekst>}
    </g>
  );
}

function Inaktiv({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} style={{ fill: "var(--surface)", stroke: "var(--line)", strokeDasharray: "4 3", strokeWidth: 1.2 }} />
      {children && <Tekst x={x + w / 2} y={y + h / 2 + 4} farge="var(--muted)" størrelse={11}>{children}</Tekst>}
    </g>
  );
}

// ---- 12.1: fire typer parallellitet ----

export function FigurParallellitetTyper() {
  const typer: { tittel: string; tekst: string; ikon: ReactNode }[] = [
    {
      tittel: "Instruksjonsnivå",
      tekst: "Flere instruksjoner i samme klokkesykel",
      ikon: (
        <>
          {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => (
            <rect key={`${r}${c}`} x={10 + c * 26 + r * 9} y={8 + r * 16} width={22} height={11} rx={3} style={{ fill: f12Stil("prosessor").bg, stroke: f12Stil("prosessor").c }} />
          )))}
        </>
      ),
    },
    {
      tittel: "Dataparallellitet",
      tekst: "Samme operasjon på mange data",
      ikon: (
        <>
          {[0, 1, 2, 3].map(c => (
            <Boks key={c} x={8 + c * 27} y={18} w={22} h={22} rolle="data" størrelse={10}>{`a${c}`}</Boks>
          ))}
        </>
      ),
    },
    {
      tittel: "Trådnivå",
      tekst: "Tråder deler minnet",
      ikon: (
        <>
          <Boks x={14} y={6} w={38} h={18} rolle="prosessor" størrelse={10}>Tråd 0</Boks>
          <Boks x={68} y={6} w={38} h={18} rolle="prosessor" størrelse={10}>Tråd 1</Boks>
          <Boks x={14} y={34} w={92} h={18} rolle="minne" størrelse={10}>Delt minne</Boks>
        </>
      ),
    },
    {
      tittel: "Oppgavenivå",
      tekst: "Uavhengige program kjører samtidig",
      ikon: (
        <>
          <Boks x={20} y={4} w={72} h={14} rolle="instruksjon" størrelse={10}>Program A</Boks>
          <Boks x={20} y={23} w={72} h={14} rolle="instruksjon" størrelse={10}>Program B</Boks>
          <Boks x={20} y={42} w={72} h={14} rolle="instruksjon" størrelse={10}>Program C</Boks>
        </>
      ),
    },
  ];
  return (
    <div className="t4160-f12-typer" role="list" aria-label="Fire typer parallellitet">
      {typer.map(t => (
        <figure key={t.tittel} className="t4160-f12-type" role="listitem">
          <svg viewBox="0 0 120 60" className="t4160-f12-typesvg" role="img" aria-label={t.tittel}>{t.ikon}</svg>
          <figcaption><strong>{t.tittel}</strong><span>{t.tekst}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

// ---- 12.1: arbeidsfordeling mellom enheter ----

// Et program med tre steg: f1 og f3 er sekvensielle, og f2 kjøres på alle dataelementene samtidig.
export function FigurArbeidsfordeling() {
  return (
    <figure className="t4160-f12-figur" aria-label="Arbeidsfordeling: f1 på CPU, f2 på fire baner i GPU, f3 tilbake på CPU">
      <svg viewBox="0 0 460 190" className="t4160-f12-svg" role="img">
        <Tekst x={6} y={22} anker="start" farge="var(--muted)" størrelse={11}>CPU</Tekst>
        <Tekst x={6} y={96} anker="start" farge="var(--muted)" størrelse={11}>GPU</Tekst>
        <Tekst x={6} y={150} anker="start" farge="var(--muted)" størrelse={11}>DSA</Tekst>
        <Boks x={80} y={8} w={96} h={28} rolle="prosessor">f1() sekvensielt</Boks>
        <Boks x={352} y={8} w={96} h={28} rolle="prosessor">f3() sekvensielt</Boks>
        {[0, 1, 2, 3].map(i => (
          <Boks key={i} x={200 + i * 38} y={84} w={34} h={28} rolle="data" størrelse={10}>{`a${i}`}</Boks>
        ))}
        <Tekst x={320} y={80} farge="var(--muted)" størrelse={11}>f2(aᵢ) kjøres samtidig</Tekst>
        <Inaktiv x={80} y={138} w={368} h={26}>Ingen oppgave for denne maskinen i programmet</Inaktiv>
        <path d="M176 36 L200 84" className="t4160-f12-pil" style={{ stroke: f12Stil("prosessor").side }} />
        <path d="M352 84 L352 36" className="t4160-f12-pil" style={{ stroke: f12Stil("resultat").side }} />
        <path d="M200 112 L200 136" className="t4160-f12-pil" style={{ stroke: "var(--muted)" }} />
      </svg>
      <figcaption className="t4160-f12-merk">Tre steg: f1 og f3 krever CPU, og f2 deles opp på dataelementene. Hver bane får ett element.</figcaption>
    </figure>
  );
}

// ---- 12.1: heterogen datamaskin ----

// Hvilken type enhet som passer best: mye dataparallellitet og lite forgrening gir SIMD-enheter, og mye forgrening gir CPU.
export function FigurHeterogen() {
  return (
    <figure className="t4160-f12-figur" aria-label="Hvilken enhet som passer til hvilken type oppgave">
      <svg viewBox="0 0 460 300" className="t4160-f12-svg" role="img">
        <rect x={60} y={30} width={185} height={115} rx={8} style={{ fill: f12Stil("data").bg, stroke: f12Stil("data").c, strokeWidth: 1 }} />
        <rect x={245} y={145} width={185} height={115} rx={8} style={{ fill: f12Stil("prosessor").bg, stroke: f12Stil("prosessor").c, strokeWidth: 1 }} />
        <line x1={60} y1={260} x2={435} y2={260} style={{ stroke: "var(--muted)" }} />
        <line x1={60} y1={260} x2={60} y2={25} style={{ stroke: "var(--muted)" }} />
        <Tekst x={248} y={284} farge="var(--muted)" størrelse={12}>Mengde forgrening →</Tekst>
        <text x={18} y={150} transform="rotate(-90 18 150)" textAnchor="middle" className="t4160-f12-svgtekst" style={{ fill: "var(--muted)", fontSize: 12 }}>Mengde dataparallellitet →</text>
        <Tekst x={70} y={45} anker="start" farge={f12Stil("data").tekst} størrelse={11}>Mye dataparallellitet,</Tekst>
        <Tekst x={70} y={58} anker="start" farge={f12Stil("data").tekst} størrelse={11}>lite forgrening</Tekst>
        <Tekst x={255} y={172} anker="start" farge={f12Stil("prosessor").tekst} størrelse={11}>Mye forgrening,</Tekst>
        <Tekst x={255} y={186} anker="start" farge={f12Stil("prosessor").tekst} størrelse={11}>lite dataparallellitet</Tekst>
        <circle cx={150} cy={100} r={7} style={{ fill: f12Stil("data").c }} />
        <Tekst x={164} y={104} anker="start" farge={f12Stil("data").tekst} størrelse={12}>GPU</Tekst>
        <circle cx={100} cy={75} r={7} style={{ fill: f12Stil("resultat").c }} />
        <Tekst x={114} y={79} anker="start" farge={f12Stil("data").tekst} størrelse={12}>DSA</Tekst>
        <circle cx={360} cy={222} r={7} style={{ fill: f12Stil("prosessor").c }} />
        <Tekst x={374} y={226} anker="start" farge={f12Stil("prosessor").tekst} størrelse={12}>CPU</Tekst>
        <Tekst x={70} y={200} anker="start" farge="var(--muted)" størrelse={11}>SIMD-enheter passer her</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Plasseringen er en illustrasjon av resonnementet, ikke en måling. Den viser hvorfor en CPU alene ikke er best overalt.</figcaption>
    </figure>
  );
}

// ---- 12.2: delt og distribuert minne ----

export function FigurFlerkjerne() {
  const k = f12Stil("prosessor");
  return (
    <figure className="t4160-f12-figur" aria-label="Delt minne med felles hovedminne, og distribuert minne med én minneenhet per node">
      <svg viewBox="0 0 460 250" className="t4160-f12-svg" role="img">
        <Tekst x={110} y={16} farge="var(--fg)" størrelse={12} vekt={600}>Delt minne</Tekst>
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <rect x={14 + i * 52} y={26} width={44} height={70} rx={6} style={{ fill: k.bg, stroke: k.c }} />
            <Tekst x={36 + i * 52} y={42} størrelse={10} farge={k.tekst}>{`K${i}`}</Tekst>
            <Boks x={20 + i * 52} y={50} w={32} h={18} rolle="minne" størrelse={9}>L1</Boks>
            <Boks x={20 + i * 52} y={72} w={32} h={18} rolle="minne" størrelse={9}>L2</Boks>
          </g>
        ))}
        <line x1={36} y1={96} x2={194} y2={96} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Boks x={60} y={108} w={110} h={22} rolle="minne" størrelse={10}>Delt LLC</Boks>
        <Tekst x={178} y={124} anker="start" farge="var(--muted)" størrelse={9}>NoC</Tekst>
        <line x1={115} y1={130} x2={115} y2={152} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Boks x={50} y={152} w={130} h={22} rolle="minne" størrelse={10}>Minnekontroller</Boks>
        <line x1={115} y1={174} x2={115} y2={196} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Boks x={50} y={196} w={130} h={24} rolle="minne" størrelse={10}>Hovedminne (DRAM)</Boks>
        <Tekst x={115} y={238} farge="var(--muted)" størrelse={10}>Alle kjerner ser samme minne</Tekst>

        <line x1={230} y1={20} x2={230} y2={236} style={{ stroke: "var(--line)" }} />
        <Tekst x={345} y={16} farge="var(--fg)" størrelse={12} vekt={600}>Distribuert minne</Tekst>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect x={250 + i * 74} y={28} width={62} height={80} rx={6} style={{ fill: k.bg, stroke: k.c }} />
            <Tekst x={281 + i * 74} y={44} størrelse={10} farge={k.tekst}>{`Node ${i}`}</Tekst>
            <Boks x={256 + i * 74} y={52} w={50} h={20} rolle="prosessor" størrelse={9}>Kjerner</Boks>
            <Boks x={256 + i * 74} y={78} w={50} h={20} rolle="minne" størrelse={9}>Minne</Boks>
          </g>
        ))}
        <line x1={250} y1={150} x2={414} y2={150} style={{ stroke: f12Stil("synk").c, strokeWidth: 2 }} />
        <Tekst x={332} y={170} farge={f12Stil("synk").tekst} størrelse={10}>Nettverk: meldinger</Tekst>
        <Tekst x={332} y={196} farge="var(--muted)" størrelse={10}>Hver node ser sitt eget minne</Tekst>
        <Tekst x={332} y={214} farge="var(--muted)" størrelse={10}>Ekstern tilgang må sendes</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Til venstre deler kjernene ett minne. Til høyre har hver node sitt eget, og kommuniserer med meldinger.</figcaption>
    </figure>
  );
}

// ---- 12.2: synkronisering ----

// Teller som økes av to tråder. Uten lås kan begge lese samme verdi. Med lås kjøres den ene økningen ferdig før den andre leser.
export function FigurSynk() {
  return (
    <div className="t4160-f12-synk" aria-label="Tapt oppdatering uten lås og riktig resultat med lås">
      <section className="t4160-f12-synk-kol">
        <h5>Uten lås</h5>
        <ol className="t4160-f12-synk-liste">
          <li><Brikke rolle="prosessor">Tråd 1</Brikke> leser <Brikke rolle="minne">teller = 5</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 2</Brikke> leser <Brikke rolle="minne">teller = 5</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 1</Brikke> skriver <Brikke rolle="resultat">6</Brikke> til <Brikke rolle="minne">teller</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 2</Brikke> skriver <Brikke rolle="advarsel">6</Brikke> til <Brikke rolle="minne">teller</Brikke></li>
        </ol>
        <p className="t4160-f12-merk">Resultatet er <Brikke rolle="advarsel">6</Brikke>, men skal være 7. Én økning er tapt.</p>
      </section>
      <section className="t4160-f12-synk-kol">
        <h5>Med lås</h5>
        <ol className="t4160-f12-synk-liste">
          <li><Brikke rolle="prosessor">Tråd 1</Brikke> tar <Brikke rolle="synk">lås</Brikke>, leser <Brikke rolle="minne">5</Brikke> og skriver <Brikke rolle="resultat">6</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 1</Brikke> slipper <Brikke rolle="synk">lås</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 2</Brikke> tar <Brikke rolle="synk">lås</Brikke>, leser <Brikke rolle="minne">6</Brikke> og skriver <Brikke rolle="resultat">7</Brikke></li>
          <li><Brikke rolle="prosessor">Tråd 2</Brikke> slipper <Brikke rolle="synk">lås</Brikke></li>
        </ol>
        <p className="t4160-f12-merk">Resultatet er <Brikke rolle="resultat">7</Brikke>. Låsen gjør at den kritiske delen kjøres én tråd om gangen.</p>
      </section>
    </div>
  );
}

// ---- 12.3: CPU og GPU ----

export function FigurCpuGpu() {
  const p = f12Stil("prosessor");
  return (
    <figure className="t4160-f12-figur" aria-label="CPU med få store kjerner, og GPU med mange små beregningsenheter">
      <svg viewBox="0 0 460 210" className="t4160-f12-svg" role="img">
        <Tekst x={105} y={16} størrelse={12} vekt={600}>CPU: få, store kjerner</Tekst>
        <rect x={10} y={28} width={190} height={170} rx={8} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
        <Boks x={20} y={38} w={170} h={34} rolle="tilstand" størrelse={10}>Kontroll og forgrening</Boks>
        <Boks x={20} y={80} w={80} h={42} rolle="prosessor" størrelse={10}>ALU</Boks>
        <Boks x={110} y={80} w={80} h={42} rolle="prosessor" størrelse={10}>ALU</Boks>
        <Boks x={20} y={130} w={170} h={56} rolle="minne" størrelse={10}>Stor hurtigbuffer</Boks>
        <Tekst x={105} y={204} farge="var(--muted)" størrelse={10}>Lav latens for én tråd</Tekst>

        <Tekst x={345} y={16} størrelse={12} vekt={600}>GPU: mange små enheter</Tekst>
        <rect x={228} y={28} width={224} height={170} rx={8} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
        {[0, 1].map(s => (
          <g key={s}>
            <Tekst x={240 + s * 110} y={46} anker="start" farge="var(--muted)" størrelse={10}>{`SM ${s}`}</Tekst>
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={240 + s * 110 + (i % 4) * 22} y={54 + Math.floor(i / 4) * 22} width={16} height={16} rx={3} style={{ fill: p.bg, stroke: p.c }} />
            ))}
          </g>
        ))}
        <Boks x={240} y={130} w={200} h={26} rolle="tilstand" størrelse={10}>Trådpool: mange tråder</Boks>
        <Boks x={240} y={164} w={200} h={24} rolle="data" størrelse={10}>Lokalt minne og globalt minne</Boks>
        <Tekst x={345} y={204} farge="var(--muted)" størrelse={10}>Høy gjennomstrømming</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Figuren viser prinsippet, ikke en bestemt prosessor. En GPU har mange enkle enheter, og CPU-en bruker plassen sin på kontroll og cache.</figcaption>
    </figure>
  );
}

// GPU-mikroarkitekturen som i kildesiden for forelesningen: én instruksjon sendes til alle SIMD-banene, og hver bane
// har sine egne registre og sin lese-/skrive-enhet. Adressene samles før de går ut på nettet og til minnet.
export function FigurGpuMikro() {
  const baner = Array.from({ length: 16 }, (_, i) => i);
  const x0 = 14;
  const steg = 27;
  const senter = (i: number) => x0 + i * steg + 12;
  const prosessor = f12Stil("prosessor");
  const linje = { stroke: "var(--muted)", strokeWidth: 1.2 } as const;
  const ramme = { fill: "none", stroke: "var(--muted)", strokeWidth: 0.8 } as const;
  return (
    <figure className="t4160-f12-figur" aria-label="GPU-mikroarkitektur: én instruksjon til 16 SIMD-baner, adresser samles før nettet og minnet">
      <svg viewBox="0 0 460 280" className="t4160-f12-svg" role="img">
        <Boks x={14} y={4} w={429} h={20} rolle="tilstand" størrelse={9}>Instruksjonsregister</Boks>
        {baner.map(i => (
          <g key={i}>
            <line x1={senter(i)} y1={24} x2={senter(i)} y2={40} style={linje} />
            <rect x={x0 + i * steg} y={40} width={24} height={110} rx={3} style={{ fill: "var(--surface)", stroke: prosessor.c, strokeWidth: 1.2 }} />
            <path d={`M${senter(i) - 7} 47 H${senter(i) + 7} L${senter(i)} 59 Z`} style={{ fill: "none", stroke: prosessor.c, strokeWidth: 1 }} />
            <rect x={x0 + i * steg + 2} y={64} width={20} height={26} rx={2} style={ramme} />
            <Tekst x={senter(i)} y={74} størrelse={6} farge="var(--muted)">Reg</Tekst>
            <Tekst x={senter(i)} y={84} størrelse={5} farge="var(--muted)">1K×32</Tekst>
            <rect x={x0 + i * steg + 2} y={96} width={20} height={44} rx={2} style={ramme} />
            <Tekst x={senter(i)} y={120} størrelse={6} farge="var(--muted)">LSU</Tekst>
            <line x1={senter(i)} y1={150} x2={senter(i)} y2={158} style={linje} />
          </g>
        ))}
        <line x1={senter(0)} y1={158} x2={senter(15)} y2={158} style={linje} />
        <line x1={95} y1={158} x2={95} y2={176} style={linje} />
        <line x1={266} y1={158} x2={266} y2={176} style={linje} />
        <Boks x={14} y={176} w={162} h={22} rolle="tilstand" størrelse={9}>Samling av adresser</Boks>
        <Boks x={196} y={176} w={140} h={22} rolle="synk" størrelse={9}>Forbindelsesnett</Boks>
        <line x1={95} y1={198} x2={95} y2={220} style={linje} />
        <line x1={266} y1={198} x2={266} y2={220} style={linje} />
        <path d="M336 187 H393 V220" style={{ ...linje, fill: "none" }} />
        <Boks x={14} y={220} w={322} h={26} rolle="minne" størrelse={9}>Lokalt minne, 64 KB</Boks>
        <Boks x={344} y={220} w={99} h={26} rolle="minne" størrelse={9}>Globalt minne</Boks>
        <Tekst x={230} y={268} farge="var(--muted)" størrelse={10}>Samme instruksjon for alle banene, hver med sitt dataelement</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">En warp er en gruppe tråder som kjører samme instruksjon. Det er én SIMD-instruksjon, og den går til alle banene samtidig. LSU er lese- og skriveenheten til banen.</figcaption>
    </figure>
  );
}

// Latens skjules ved å bytte til en annen warp når en venter på minne. Hver rute er en klokkesykel.
export function FigurLatens() {
  const rader: { navn: string; mønster: ("K" | "V")[] }[] = [
    { navn: "Warp 0", mønster: ["K", "K", "V", "V", "V", "K", "K", "K"] },
    { navn: "Warp 1", mønster: ["V", "V", "K", "K", "K", "V", "V", "K"] },
    { navn: "Warp 2", mønster: ["V", "V", "V", "V", "K", "K", "K", "V"] },
  ];
  const kjorer = (m: ("K" | "V")[], i: number) => m[i] === "K";
  return (
    <figure className="t4160-f12-figur" aria-label="Tidslinje for tre warper: en kjører når de andre venter">
      <div className="t4160-f12-latens">
        {rader.map(r => (
          <div key={r.navn} className="t4160-f12-latens-rad">
            <span className="t4160-f12-latens-navn">{r.navn}</span>
            {r.mønster.map((_, i) => (
              <span key={i} className="t4160-f12-rute" style={kjorer(r.mønster, i) ? { background: f12Stil("prosessor").bg, borderColor: f12Stil("prosessor").c, color: f12Stil("prosessor").tekst } : { background: f12Stil("advarsel").bg, borderColor: f12Stil("advarsel").c, color: f12Stil("advarsel").tekst }}>
                {kjorer(r.mønster, i) ? "Kjører" : "Venter"}
              </span>
            ))}
          </div>
        ))}
        <div className="t4160-f12-latens-rad t4160-f12-latens-sum">
          <span className="t4160-f12-latens-navn">Kjører</span>
          {Array.from({ length: 8 }, (_, i) => {
            const antall = rader.filter(r => kjorer(r.mønster, i)).length;
            return <span key={i} className="t4160-f12-rute-tall">{antall}</span>;
          })}
        </div>
      </div>
      <figcaption className="t4160-f12-merk">Når warp 0 venter på minne, kjører en annen warp. Minst én warp kjører i hver rute, så enheten er i bruk.</figcaption>
    </figure>
  );
}

// ---- 12.4: MSI-tilstander ----

// MSI-tilstandene og de seks overgangene i læreboken (skrivebasert koherensprotokoll med tilbakeskriving).
// Heltrukne piler er kjernens egne forespørsler. Stiplede piler er forespørsler fra bussen, altså fra en annen kjerne.
export function FigurMsi() {
  const m = f12Stil("tilstand");
  const s = f12Stil("prosessor");
  const i = f12Stil("minne");
  const kjerne = { fill: "none", stroke: "var(--muted)" } as const;
  const buss = { fill: "none", stroke: "var(--muted)", strokeDasharray: "5 4" } as const;
  return (
    <figure className="t4160-f12-figur" aria-label="Tilstandene I, S og M i MSI-protokollen med de seks overgangene">
      <svg viewBox="0 -24 480 300" className="t4160-f12-svg" role="img">
        <defs>
          <marker id="f12-pil" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" style={{ fill: "var(--muted)" }} />
          </marker>
        </defs>
        <circle cx={70} cy={190} r={40} style={{ fill: i.bg, stroke: i.c, strokeWidth: 2 }} />
        <Tekst x={70} y={186} størrelse={18} farge={i.tekst} vekt={700}>I</Tekst>
        <Tekst x={70} y={204} størrelse={10} farge={i.tekst}>ugyldig</Tekst>
        <circle cx={230} cy={56} r={40} style={{ fill: s.bg, stroke: s.c, strokeWidth: 2 }} />
        <Tekst x={230} y={52} størrelse={18} farge={s.tekst} vekt={700}>S</Tekst>
        <Tekst x={230} y={70} størrelse={10} farge={s.tekst}>delt, lik minnet</Tekst>
        <circle cx={390} cy={190} r={40} style={{ fill: m.bg, stroke: m.c, strokeWidth: 2 }} />
        <Tekst x={390} y={186} størrelse={18} farge={m.tekst} vekt={700}>M</Tekst>
        <Tekst x={390} y={202} størrelse={10} farge={m.tekst}>endret,</Tekst>
        <Tekst x={390} y={215} størrelse={10} farge={m.tekst}>eneste kopi</Tekst>

        {/* Selvsløyfer: I ved bussforespørsler, S ved lesing og ved andres lesing, M ved lesing og skriving */}
        <path d="M36 178 C 0 156 0 224 36 202" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={buss} />
        <path d="M214 22 C 196 -12 264 -12 246 22" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={kjerne} />
        <Tekst x={230} y={-10} størrelse={10}>Les, eller annen les: ingen endring</Tekst>
        <path d="M428 178 C 470 154 470 218 428 202" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={kjerne} />
        <Tekst x={390} y={252} størrelse={10}>Les og skriv: treff</Tekst>
        {/* I til S: kjernen leser, og den har ikke kopien */}
        <path d="M66 151 Q34 70 196 30" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={kjerne} />
        <Tekst x={40} y={40} anker="start" størrelse={10}>Les: bom</Tekst>
        {/* S til I: en annen kjerne skriver, så kopien blir ugyldig */}
        <path d="M204 84 Q150 110 96 166" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={buss} />
        <Tekst x={142} y={106} anker="end" størrelse={10}>Annen skriver:</Tekst>
        <Tekst x={142} y={118} anker="end" størrelse={10}>invalider</Tekst>
        {/* S til M: kjernen skriver, og de andre kopiene blir invalidert */}
        <path d="M262 28 Q420 40 414 152" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={kjerne} />
        <Tekst x={300} y={18} anker="start" størrelse={10}>Skriv: invaliderer</Tekst>
        {/* M til S: en annen kjerne leser, og M skriver tilbake */}
        <path d="M362 156 Q310 110 262 80" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={buss} />
        <Tekst x={300} y={134} størrelse={10}>Annen leser: skriv</Tekst>
        <Tekst x={300} y={146} størrelse={10}>tilbake, deles</Tekst>
        {/* I til M: kjernen skriver, og kopien hentes først */}
        <path d="M110 190 L348 190" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={kjerne} />
        <Tekst x={230} y={180} størrelse={10}>Skriv: skrivebom</Tekst>
        {/* M til I: en annen kjerne skriver, og M skriver tilbake og blir ugyldig */}
        <path d="M358 224 Q230 268 102 224" className="t4160-f12-pil" markerEnd="url(#f12-pil)" style={buss} />
        <Tekst x={230} y={262} størrelse={10}>Annen skriver: skriv tilbake, ugyldig</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Heltrukne piler er kjernens egne forespørsler. Stiplede piler er forespørsler fra bussen, fra en annen kjerne. Selvsløyfen på I står for bussforespørsler som ikke endrer tilstanden.</figcaption>
    </figure>
  );
}

// ---- K24 oppgave 5: CPU og akselerator med eget minne ----

export function FigurAkseleratorOppsett() {
  return (
    <figure className="t4160-f12-figur" aria-label="CPU med 256 GB minne og 2 GOps/s, akselerator med 40 GB minne og 10 GOps/s, og busser mellom dem">
      <svg viewBox="0 0 460 250" className="t4160-f12-svg" role="img">
        <Boks x={30} y={14} w={150} h={50} rolle="minne" størrelse={12}>CPU-minne 256 GB</Boks>
        <Boks x={280} y={14} w={150} h={50} rolle="minne" størrelse={12}>Akseleratorminne 40 GB</Boks>
        <Boks x={30} y={180} w={150} h={50} rolle="prosessor" størrelse={12}>CPU 2 GOps/s</Boks>
        <Boks x={280} y={180} w={150} h={50} rolle="prosessor" størrelse={12}>Akselerator 10 GOps/s</Boks>
        <line x1={105} y1={64} x2={105} y2={180} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Tekst x={118} y={124} anker="start" størrelse={11}>32 GB/s</Tekst>
        <line x1={355} y1={64} x2={355} y2={180} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Tekst x={368} y={124} anker="start" størrelse={11}>512 GB/s</Tekst>
        <line x1={180} y1={205} x2={280} y2={205} style={{ stroke: f12Stil("advarsel").c, strokeWidth: 3 }} />
        <Boks x={190} y={112} w={80} h={22} rolle="advarsel" størrelse={11}>4 GB/s</Boks>
        <Tekst x={230} y={160} farge="var(--muted)" størrelse={10}>Svakeste buss</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Figuren og tallene er de samme som i oppgaven. Flaskehalsen er bussen mellom CPU og akselerator.</figcaption>
    </figure>
  );
}

// ---- 12.5: heterogen brikke (egen skjematisk illustrasjon) ----

export function FigurBrikke() {
  const kjerner = [0, 1, 2, 3];
  return (
    <figure className="t4160-f12-figur" aria-label="Skjema av en heterogen brikke med CPU-kjerner, GPU, DSA og felles minne">
      <svg viewBox="0 0 460 250" className="t4160-f12-svg" role="img">
        <rect x={10} y={10} width={350} height={180} rx={12} style={{ fill: "none", stroke: "var(--line)", strokeWidth: 1.5, strokeDasharray: "5 4" }} />
        <Tekst x={22} y={28} anker="start" farge="var(--muted)" størrelse={11}>Prosessorbrikken</Tekst>
        {kjerner.map(i => (
          <Boks key={i} x={24 + i * 76} y={38} w={66} h={38} rolle="prosessor" størrelse={10}>{`CPU ${i}`}</Boks>
        ))}
        <Boks x={24} y={92} w={150} h={46} rolle="data" størrelse={10}>GPU: mange enkle enheter</Boks>
        <Boks x={190} y={92} w={150} h={46} rolle="resultat" størrelse={10}>DSA: én type oppgave</Boks>
        <Boks x={24} y={150} w={316} h={22} rolle="minne" størrelse={10}>Delt hurtigbuffer (LLC)</Boks>
        <Boks x={24} y={180} w={150} h={22} rolle="minne" størrelse={10}>Minnekontroller</Boks>
        <line x1={174} y1={191} x2={370} y2={191} style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
        <Boks x={370} y={176} w={80} h={30} rolle="minne" størrelse={10}>DRAM</Boks>
        <Tekst x={410} y={224} farge="var(--muted)" størrelse={10}>Minnebrikker</Tekst>
        <Tekst x={22} y={236} anker="start" farge="var(--muted)" størrelse={10}>Alle enhetene deler minnet via den samme minnekontrolleren.</Tekst>
      </svg>
      <figcaption className="t4160-f12-merk">Egen skjematisk illustrasjon. Den viser prinsippet med CPU-er, GPU og DSA på én brikke, ikke en bestemt prosessor.</figcaption>
    </figure>
  );
}
