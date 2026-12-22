// Minnefigurer for TDT4160-flashcards: SRAM- og DRAM-celle, minnehierarkiet, to-veis hurtigbuffer, TLB, UMA/NUMA og MSI.
// Variant-formatet er beskrevet ved hver komponent. Svar som spørsmålet skal finne, er skjult med «?».
import { Svg } from "../../../data/curriculum/lessons/figureKit";
import { Boks, Kant, Linje, NOYTRAL, Rute, stil, Tekst, Tilstand } from "./tdt4160FigureKit";

// ---------------------------------------------------------------------------
// SRAM-celle (seks transistorer): to kryssede invertere holder verdien. Ordlinjen WL slår på aksessen til bitlinjene.
// Variant "celle-quiz" markerer ordlinjen og viser den som «?».
// ---------------------------------------------------------------------------

export function Sram({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  return (
    <Svg label="SRAM-celle med to kryssede invertere og aksesstransistorer. Ordlinjen og bitlinjene er merket." width={520} height={260}>
      <Rute x={170} y={70} w={180} h={110} s={stil("minne")}>
        <Boks x={190} y={90} w={60} h={30} label="Inv." s={NOYTRAL} />
        <Boks x={270} y={130} w={60} h={30} label="Inv." s={NOYTRAL} />
        <Tekst x={260} y={170} størrelse={11}>lagrer 1 bit</Tekst>
      </Rute>
      <Linje d="M250 60 V40" pil={false} aktiv={quiz} />
      <Rute x={200} y={14} w={100} h={28} s={stil("funct3")} ramme={quiz}>
        <Tekst x={250} y={33} fet>{quiz ? "?" : "WL"}</Tekst>
      </Rute>
      <Linje d="M200 200 V180" pil={false} />
      <Linje d="M320 200 V180" pil={false} />
      <Tekst x={200} y={224} fet>BL</Tekst>
      <Tekst x={320} y={224} fet>BL̄</Tekst>
      <Tekst x={20} y={120} anker="start" størrelse={12}>Seks transistorer per bit</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// DRAM-celle (én transistor og én kondensator). Ladningen i kondensatoren lekker, så cellen må oppfriskes.
// Variant "celle-quiz" skjuler navnet på aksesstransistoren.
// ---------------------------------------------------------------------------

export function Dram({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  return (
    <Svg label="DRAM-celle med én transistor og én kondensator. Transistoren styres av ordlinjen." width={460} height={240}>
      <Rute x={150} y={30} w={130} h={44} s={stil("minne")} ramme={quiz}>
        <Tekst x={215} y={57} fet>{quiz ? "?" : "Transistor"}</Tekst>
      </Rute>
      <Linje d="M215 30 V20" pil={false} />
      <Tekst x={215} y={16} fet>WL</Tekst>
      <Linje d="M280 52 H340 V140" pil={false} />
      <Tekst x={352} y={70} anker="start" størrelse={12} fet>BL</Tekst>
      <Linje d="M215 74 V110" pil={false} />
      <Linje d="M190 110 H240" pil={false} />
      <Linje d="M190 124 H240" pil={false} />
      <Linje d="M215 124 V160" pil={false} />
      <Tekst x={215} y={180} fet>Kondensator</Tekst>
      <Tekst x={20} y={220} anker="start" størrelse={12}>Ladningen lekker ut, så cellen må oppfriskes jevnlig.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Minnehierarkiet: fra registre (raskest, minst) til disk (tregest, størst).
// Variant "quiz-L2" skjuler navnet på det valgte nivået. Varianten er nivåets nøkkel: L1, L2, L3, DRAM eller Disk.
// ---------------------------------------------------------------------------

const NIVAER = [
  { key: "Reg", label: "Registre" },
  { key: "L1", label: "L1-cache" },
  { key: "L2", label: "L2-cache" },
  { key: "L3", label: "L3-cache" },
  { key: "DRAM", label: "Hovedminne (DRAM)" },
  { key: "Disk", label: "Disk" },
];

export function Minnehierarki({ variant }: { variant?: string }) {
  const skjul = variant?.startsWith("quiz-") ? variant.slice(5) : undefined;
  return (
    <Svg label="Minnehierarkiet fra registre øverst til disk nederst. Raskere og mindre øverst, tregere og større nederst." width={520} height={360}>
      <Tekst x={20} y={22} anker="start" størrelse={12} fet>Raskere og mindre</Tekst>
      <Tekst x={20} y={346} anker="start" størrelse={12} fet>Tregere og større</Tekst>
      {NIVAER.map((n, i) => {
        const bredde = 120 + i * 50;
        const x = 260 - bredde / 2;
        const y = 40 + i * 50;
        const ramme = skjul === n.key;
        return (
          <Rute key={n.key} x={x} y={y} w={bredde} h={40} s={stil(i < 2 ? "funct3" : "minne")} ramme={ramme}>
            <Tekst x={260} y={y + 25} fet>{ramme ? "?" : n.label}</Tekst>
          </Rute>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// To-veis assosiativ hurtigbuffer. To veier sjekkes parallelt, og treffet velger dataene via multiplekseren.
// Variant "2vei-quiz" skjuler etiketten på treff-signalet.
// ---------------------------------------------------------------------------

export function ToVeiCache({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  return (
    <Svg label="To-veis assosiativ hurtigbuffer. Begge veiene sammenlignes med taggen, og treffet velger dataene." width={700} height={250}>
      <Tekst x={20} y={40} anker="start" størrelse={12} fet>Indeks</Tekst>
      <Rute x={100} y={20} w={220} h={36} s={stil("minne")}>
        <Tekst x={210} y={43} fet>Vei 0: Gyldig | Tag | Data</Tekst>
      </Rute>
      <Rute x={100} y={90} w={220} h={36} s={stil("minne")}>
        <Tekst x={210} y={113} fet>Vei 1: Gyldig | Tag | Data</Tekst>
      </Rute>
      <Linje d="M320 38 H370" pil={false} />
      <Linje d="M320 108 H370" pil={false} />
      <Rute x={370} y={20} w={110} h={36} s={stil("funct3")}><Tekst x={425} y={43} fet>= Tag</Tekst></Rute>
      <Rute x={370} y={90} w={110} h={36} s={stil("funct3")}><Tekst x={425} y={113} fet>= Tag</Tekst></Rute>
      <Linje d="M480 38 H520 V70" pil={false} />
      <Linje d="M480 108 H520 V90" pil={false} />
      <Rute x={520} y={50} w={90} h={60} s={stil("rd")}><Tekst x={565} y={86} fet>Mux</Tekst></Rute>
      <Linje d="M610 80 H650" pil={false} />
      <Tekst x={660} y={84} anker="start" fet>Data</Tekst>
      <Rute x={20} y={170} w={150} h={40} s={stil("funct3")} ramme={quiz}>
        <Tekst x={95} y={195} fet>{quiz ? "Treff = ?" : "Treff"}</Tekst>
      </Rute>
      <Tekst x={20} y={236} anker="start" størrelse={12}>Treff når gyldig = 1 og taggen er lik i én av veiene.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// TLB og adresseoversettelse: virtuell adresse splittes i VPN og sideforskyvning. TLB gir fysisk sidenummer ved treff.
// Ved bom slår maskinvaren opp i sidetabellen i hovedminnet. Variant "tlb-quiz" skjuler utfallet ved bom.
// ---------------------------------------------------------------------------

export function TlbFlyt({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  return (
    <Svg label="Adresseoversettelse med TLB. Virtuelt sidenummer (VPN) slås opp i TLB, eller i sidetabellen ved bom." width={640} height={300}>
      <Rute x={20} y={30} w={150} h={40} s={stil("minne")}><Tekst x={95} y={55} fet>Virtuell adresse</Tekst></Rute>
      <Linje d="M170 50 H210" pil={false} />
      <Rute x={210} y={30} w={130} h={40} s={stil("funct3")}><Tekst x={275} y={55} fet>TLB</Tekst></Rute>
      <Linje d="M340 50 H380" pil={false} />
      <Rute x={380} y={30} w={130} h={40} s={stil("minne")}><Tekst x={445} y={55} fet>Fysisk sidenummer</Tekst></Rute>
      <Linje d="M275 70 V110" pil={false} />
      <Rute x={210} y={110} w={130} h={44} s={stil("rd")} ramme={quiz}>
        <Tekst x={275} y={137} fet>{quiz ? "Bom = ?" : "Sidetabell"}</Tekst>
      </Rute>
      {!quiz && <Tekst x={210} y={178} anker="start" størrelse={12}>Ved bom leses sidetabellen i hovedminnet.</Tekst>}
      <Tekst x={20} y={270} anker="start" størrelse={12}>Den virtuelle adressen deles i VPN og sideforskyvning. Sideforskyvningen kopieres uendret.</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// UMA og NUMA. UMA: alle prosessorer deler én minneressurs med lik tid. NUMA: hver node har egen minnedel.
// Variant "numa-quiz" skjuler etiketten på ekstern latens.
// ---------------------------------------------------------------------------

export function UmaNuma({ variant }: { variant?: string }) {
  const kind = variant?.startsWith("numa") ? "numa" : "uma";
  if (kind === "uma") {
    return (
      <Svg label="UMA: fire prosessorer er koblet til ett felles minne via en felles buss." width={600} height={230}>
        {[0, 1, 2, 3].map((i) => (
          <Rute key={i} x={40 + i * 130} y={20} w={100} h={50} s={stil("rs1")}>
            <Tekst x={90 + i * 130} y={50} fet>CPU {i}</Tekst>
          </Rute>
        ))}
        <Linje d="M90 70 V110 H490" pil={false} />
        <Linje d="M220 70 V110" pil={false} />
        <Linje d="M350 70 V110" pil={false} />
        <Linje d="M480 70 V110" pil={false} />
        <Rute x={220} y={110} w={260} h={60} s={stil("minne")}><Tekst x={350} y={145} fet>Felles minne</Tekst></Rute>
      </Svg>
    );
  }
  const skjul = variant?.endsWith("-quiz");
  return (
    <Svg label="NUMA: to noder med prosessorer og egen minnedel. Nodene er koblet sammen med en forbindelse." width={600} height={240}>
      <Rute x={30} y={20} w={230} h={190} s={NOYTRAL}>
        <Tekst x={145} y={44} fet>Node 0</Tekst>
        <Rute x={50} y={60} w={80} h={40} s={stil("rs1")}><Tekst x={90} y={85} fet>CPU</Tekst></Rute>
        <Rute x={150} y={130} w={90} h={60} s={stil("minne")}><Tekst x={195} y={165} fet>Minne 0</Tekst></Rute>
        <Linje d="M90 100 V130 H150" pil={false} />
      </Rute>
      <Rute x={340} y={20} w={230} h={190} s={NOYTRAL}>
        <Tekst x={455} y={44} fet>Node 1</Tekst>
        <Rute x={360} y={60} w={80} h={40} s={stil("rs1")}><Tekst x={400} y={85} fet>CPU</Tekst></Rute>
        <Rute x={360} y={130} w={90} h={60} s={stil("minne")}><Tekst x={405} y={165} fet>Minne 1</Tekst></Rute>
        <Linje d="M400 100 V130" pil={false} />
      </Rute>
      <Linje d="M260 110 H340" pil={false} aktiv />
      <Rute x={240} y={80} w={120} h={24} s={stil("funct3")} ramme={skjul}>
        <Tekst x={300} y={97} størrelse={11} fet>{skjul ? "?" : "Forbindelse"}</Tekst>
      </Rute>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// MSI-protokollen. Tilstandene er I (ugyldig), S (delt, lest) og M (endret, eneste kopi).
// Variant "msi-quiz" skjuler etiketten på overgangen fra S til M. Overgangene er: PrRd, PrWr, BusRd, BusRdX og BusUpgr.
// ---------------------------------------------------------------------------

export function Msi({ variant }: { variant?: string }) {
  const skjul = variant?.endsWith("-quiz");
  return (
    <Svg label="MSI-tilstandsdiagram med tilstandene I, S og M og overgangene mellom dem." width={520} height={320}>
      <Tilstand cx={110} cy={230} label="I" sub="ugyldig" s={stil("minne")} />
      <Tilstand cx={260} cy={80} label="S" sub="delt, lest" s={stil("rs1")} />
      <Tilstand cx={410} cy={230} label="M" sub="endret" s={stil("rd")} />
      <Kant x1={110} y1={230} x2={260} y2={80} forskyv={22} label="PrRd / BusRd" />
      <Kant x1={260} y1={80} x2={110} y2={230} forskyv={22} label="BusRdX / -" />
      <Kant x1={260} y1={80} x2={410} y2={230} forskyv={22} label={skjul ? "PrWr / ?" : "PrWr / BusUpgr"} />
      <Kant x1={410} y1={230} x2={260} y2={80} forskyv={22} label="BusRd / Flush" />
      <Kant x1={110} y1={230} x2={410} y2={230} forskyv={22} label="PrWr / BusRdX" />
      <Kant x1={410} y1={230} x2={110} y2={230} forskyv={22} label="BusRdX / Flush" />
      <Tekst x={260} y={310} størrelse={12}>PrRd og PrWr er lesing og skriving fra prosessoren. BusRd, BusRdX og BusUpgr kommer fra bussen.</Tekst>
    </Svg>
  );
}
