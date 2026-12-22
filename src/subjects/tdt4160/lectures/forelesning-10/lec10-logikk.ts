// Modell for forelesning 10: minneadresser, hurtigbuffer, erstatning, skriveprinsipper og aksesstid.
// Alle figurer, simuleringer og eksamenskort bruker denne modellen, så faglogikken bare finnes ett sted.
// Konvensjon: en bom koster oppslaget i nivået og straffen fra neste nivå. Bomraten i et nivå er lokal,
// det vil si andelen av forespørslene som når nivået, og som bommer der. Dette er samme regning som i eksamen.

export type Skriving = "tilbake" | "gjennom"; // write-back eller write-through
export type Allokering = "alloker" | "ingen"; // write-allocate eller no-write-allocate
export type Erstatning = "lru" | "tilfeldig";

export type Format = {
  adressebit: number;
  kapasitet: number; // bytes med data
  blokk: number; // bytes per blokk
  veier: number; // 1 = direktetilordnet, n = n-veis, "fullt" håndteres ved veier = linjer
};

export type Beregning = {
  gyldig: boolean;
  blokker: number; // antall blokker (cachelinjer)
  sett: number;
  offsetBit: number;
  indeksBit: number;
  tagBit: number;
  dataBit: number; // kapasitet i bit
  overheadPerLinje: number; // gyldig-bit + dirty-bit + tag
  overhead: number; // overhead for alle linjer
  totalBit: number; // data + overhead
};

export function log2(n: number): number {
  return Math.round(Math.log2(n));
}

export function erPotens2(n: number): boolean {
  return Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;
}

// Beregner adresseoppdeling, antall blokker og bits med overhead. Ved ugyldige verdier er gyldig = false.
export function beregn(f: Format, skriving: Skriving = "tilbake"): Beregning {
  const gyldig = erPotens2(f.kapasitet) && erPotens2(f.blokk) && erPotens2(f.veier) && f.blokk <= f.kapasitet;
  if (!gyldig) {
    return { gyldig: false, blokker: 0, sett: 0, offsetBit: 0, indeksBit: 0, tagBit: 0, dataBit: 0, overheadPerLinje: 0, overhead: 0, totalBit: 0 };
  }
  const blokker = f.kapasitet / f.blokk;
  const sett = blokker / f.veier;
  const offsetBit = log2(f.blokk);
  const indeksBit = log2(sett);
  const tagBit = f.adressebit - indeksBit - offsetBit;
  const dirty = skriving === "tilbake" ? 1 : 0;
  const overheadPerLinje = 1 + dirty + tagBit; // gyldig-bit, dirty-bit og tag
  const dataBit = f.kapasitet * 8;
  const overhead = blokker * overheadPerLinje;
  return { gyldig: true, blokker, sett, offsetBit, indeksBit, tagBit, dataBit, overheadPerLinje, overhead, totalBit: dataBit + overhead };
}

// Splitter en adresse i tag, indeks og offset, og gir hvilket sett og hvilken byte i blokka den tilhører.
export function splitt(adr: number, f: Format) {
  const b = beregn(f);
  const offset = adr % f.blokk;
  const blokkNr = Math.floor(adr / f.blokk);
  const sett = blokkNr % b.sett;
  const tag = Math.floor(blokkNr / b.sett);
  return { adr, tag, indeks: sett, offset, blokkNr };
}

export function binaer(n: number, bits: number): string {
  return n.toString(2).padStart(bits, "0");
}

export function hex(n: number, bits: number): string {
  return "0x" + n.toString(16).toUpperCase().padStart(Math.ceil(bits / 4), "0");
}

// ---- Simulering av hurtigbuffer ----

export type Tilgang = { adr: number; type: "L" | "S" };

export type Linje = { gyldig: boolean; tag: number; dirty: boolean; blokkNr: number };

export type Steg = {
  nr: number; // 1-basert nummer i sekvensen
  adr: number;
  type: "L" | "S";
  tag: number;
  indeks: number;
  offset: number;
  treff: boolean;
  veiValgt: number | null; // veien treffet eller lastet inn i
  utkastet: { blokkNr: number; dirty: boolean } | null;
  skrevetTilMinne: boolean; // true når data gikk til hovedminnet i dette steget
  innlastet: boolean; // true når hele blokken ble hentet fra minnet
  // Tilstand etter steget
  linjer: Linje[][]; // linjer[sett][vei]
  rekkefolge: number[][]; // LRU-rekkefølge per sett, minst brukt først
  klasse: "treff" | "tvungen" | "kapasitet" | "konflikt" | null; // klassifisering av bom
};

export type Resultat = {
  steg: Steg[];
  treff: number;
  bom: number;
  treffrate: number;
  bomrate: number;
  tvungne: number;
  kapasitet: number;
  konflikt: number;
  minneSkriv: number; // skriveoperasjoner til hovedminnet
};

// Enkel, deterministisk tilfeldig generator, så simuleringen kan gjentas.
function tilfeldigFrø(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Kjører en sekvens av minnetilganger gjennom hurtigbufferen.
export function simuler(
  f: Format,
  sekvens: Tilgang[],
  opts: { skriving?: Skriving; allokering?: Allokering; erstatning?: Erstatning; seed?: number } = {},
): Resultat {
  const skriving = opts.skriving ?? "tilbake";
  const allokering = opts.allokering ?? "alloker";
  const erstatning = opts.erstatning ?? "lru";
  const b = beregn(f, skriving);
  if (!b.gyldig) throw new Error("Ugyldig hurtigbuffer");
  const tilfeldig = tilfeldigFrø(opts.seed ?? 1);

  const linjer: Linje[][] = Array.from({ length: b.sett }, () =>
    Array.from({ length: f.veier }, () => ({ gyldig: false, tag: 0, dirty: false, blokkNr: -1 })),
  );
  // LRU-rekkefølge: indeks 0 er minst nylig brukt.
  const rekkefolge: number[][] = Array.from({ length: b.sett }, () => Array.from({ length: f.veier }, (_, v) => v));

  // Referansebuffer med samme kapasitet, fullt assosiativ og LRU. Brukes til å skille konflikt- og kapasitetsbom.
  const fullLinjer = b.blokker;
  const full: number[] = []; // blokknumre, minst nylig brukt først
  const sett = new Set<number>(); // blokker som er sett før

  const steg: Steg[] = [];
  let treff = 0;
  let bom = 0;
  let tvungne = 0;
  let kapasitet = 0;
  let konflikt = 0;
  let minneSkriv = 0;

  sekvens.forEach((t, i) => {
    const sp = splitt(t.adr, f);
    const s = linjer[sp.indeks];
    const blokkNr = sp.blokkNr;

    // Fullt assosiativ referanse for klassifisering
    const fullTreff = full.includes(blokkNr);
    const forsteGang = !sett.has(blokkNr);
    sett.add(blokkNr);
    const fi = full.indexOf(blokkNr);
    if (fi >= 0) full.splice(fi, 1);
    full.push(blokkNr);
    if (full.length > fullLinjer) full.shift();

    let veiTreff = -1;
    for (let v = 0; v < f.veier; v++) {
      if (s[v].gyldig && s[v].tag === sp.tag) {
        veiTreff = v;
        break;
      }
    }

    let veiValgt: number | null = null;
    let utkastet: Steg["utkastet"] = null;
    let skrevetTilMinne = false;
    let innlastet = false;
    let klasse: Steg["klasse"];

    const bruk = (v: number) => {
      const r = rekkefolge[sp.indeks];
      const p = r.indexOf(v);
      r.splice(p, 1);
      r.push(v);
    };

    if (veiTreff >= 0) {
      treff++;
      veiValgt = veiTreff;
      bruk(veiTreff);
      if (t.type === "S") {
        if (skriving === "tilbake") s[veiTreff].dirty = true;
        else {
          skrevetTilMinne = true;
          minneSkriv++;
        }
      }
      klasse = "treff";
    } else {
      bom++;
      if (forsteGang) {
        tvungne++;
        klasse = "tvungen";
      } else if (fullTreff) {
        konflikt++;
        klasse = "konflikt";
      } else {
        kapasitet++;
        klasse = "kapasitet";
      }
      if (t.type === "S" && allokering === "ingen") {
        // Skrivebom uten allokering: data går rett til minnet, og cachen endres ikke.
        skrevetTilMinne = true;
        minneSkriv++;
      } else {
        // Velg vei: første ledige, ellers erstatning.
        let v = s.findIndex(l => !l.gyldig);
        if (v < 0) {
          v = erstatning === "lru" ? rekkefolge[sp.indeks][0] : Math.floor(tilfeldig() * f.veier);
          const ut = s[v];
          utkastet = { blokkNr: ut.blokkNr, dirty: ut.dirty };
          if (ut.dirty) {
            skrevetTilMinne = true;
            minneSkriv++;
          }
        }
        s[v] = { gyldig: true, tag: sp.tag, dirty: false, blokkNr };
        innlastet = true;
        veiValgt = v;
        bruk(v);
        if (t.type === "S") {
          if (skriving === "tilbake") s[v].dirty = true;
          else {
            skrevetTilMinne = true;
            minneSkriv++;
          }
        }
      }
    }

    steg.push({
      nr: i + 1,
      adr: t.adr,
      type: t.type,
      tag: sp.tag,
      indeks: sp.indeks,
      offset: sp.offset,
      treff: veiTreff >= 0,
      veiValgt,
      utkastet,
      skrevetTilMinne,
      innlastet,
      linjer: linjer.map(rad => rad.map(l => ({ ...l }))),
      rekkefolge: rekkefolge.map(r => [...r]),
      klasse,
    });
  });

  const n = sekvens.length;
  return {
    steg,
    treff,
    bom,
    treffrate: n ? treff / n : 0,
    bomrate: n ? bom / n : 0,
    tvungne,
    kapasitet,
    konflikt,
    minneSkriv,
  };
}

// Tom hurtigbuffer med samme form som simuleringen: sett × veier, alle linjer ugyldige.
export function tomCache(f: Format): Linje[][] {
  const b = beregn(f);
  return Array.from({ length: b.sett }, () =>
    Array.from({ length: f.veier }, () => ({ gyldig: false, tag: 0, dirty: false, blokkNr: -1 })),
  );
}

// Amdahls lov: andelen av kjøretiden som venter på minnet, og forholdet minnetiden skaleres med. Gir speed-up.
export function amdahl(andelVenting: number, forhold: number): number {
  return 1 / (1 - andelVenting + andelVenting * forhold);
}

// ---- Aksesstid ----

export type Niva = { navn: string; latens: number; bomrate: number }; // lokal bomrate for nivået

// Gjennomsnittlig minneaksesstid (AMAT). Hvert nivå legger sin latens til for hver forespørsel som når det.
// Bidraget fra nivå k er andelen som når nivå k, ganget med latensen i nivå k. Minnet er siste nivå.
export function amat(niva: Niva[], minne: number) {
  const trinn: { navn: string; andel: number; latens: number; bidrag: number }[] = [];
  let nar = 1;
  for (const n of niva) {
    trinn.push({ navn: n.navn, andel: nar, latens: n.latens, bidrag: nar * n.latens });
    nar *= n.bomrate;
  }
  trinn.push({ navn: "Minnet", andel: nar, latens: minne, bidrag: nar * minne });
  const total = trinn.reduce((s, t) => s + t.bidrag, 0);
  return { total, trinn, globalBomrate: nar };
}

// CPI etter forelesningen: grunn-CPI pluss minneforespørsler per instruksjon ganget med AMAT.
export function cpi(grunnCpi: number, minneForPerInstr: number, amatVerdi: number) {
  return grunnCpi + minneForPerInstr * amatVerdi;
}

// Utførelsestid i nanosekunder: instruksjoner × CPI × klokkeperiode.
export function utforelsestid(instr: number, cpiVerdi: number, periodeNs: number) {
  return instr * cpiVerdi * periodeNs;
}

// ---- Eksempler fra forelesningen og eksamen ----

// Forelesningens eksempel med 8 byte blokker og 32 byte cache. Adressene leses i rekkefølgen 24, 12 og 8.
export const EKS_8BYTE: Format = { adressebit: 8, kapasitet: 32, blokk: 8, veier: 1 };
export const EKS_8BYTE_SEKV: Tilgang[] = [24, 12, 8].map(adr => ({ adr, type: "L" as const }));

// 22D oppgave 8: direktetilordnet, 16-bit adresser, 8 linjer, 16 byte blokker.
export const EKS_22D: Format = { adressebit: 16, kapasitet: 128, blokk: 16, veier: 1 };
export const EKS_22D_SEKV: Tilgang[] = [0b0010110110110011, 0b0000011011111100, 0b0010110110111000, 0b1010101010101011].map(adr => ({ adr, type: "L" as const }));

// 23D oppgave 6: 8-bit adresser, 2 byte linjer, 4 veier, 2 sett. Sekvensen har 9 tilganger.
export const EKS_23D: Format = { adressebit: 8, kapasitet: 16, blokk: 2, veier: 4 };
export const EKS_23D_SEKV: Tilgang[] = [0b00110000, 0b10100010, 0b10011001, 0b01011101, 0b00110111, 0b10011010, 0b01011110, 0b01101100, 0b10100010].map(adr => ({ adr, type: "L" as const }));
// Redesign fra 23D: 4 sett og 2 veier. Samme kapasitet, men færre bits i tag.
export const EKS_23D_REDESIGN: Format = { adressebit: 8, kapasitet: 16, blokk: 2, veier: 2 };

// K25 oppgave 4: 256 KiB direktetilordnet, 64 byte blokker, 32-bit adresser.
export const EKS_K25: Format = { adressebit: 32, kapasitet: 256 * 1024, blokk: 64, veier: 1 };
// D25 oppgave 7: 256 KiB, 2-veis, 128 byte blokker, 32-bit adresser.
export const EKS_D25: Format = { adressebit: 32, kapasitet: 256 * 1024, blokk: 128, veier: 2 };
// K26 oppgave 6.3: 2-veis settassosiativ med adresseformat tag 31–14, indeks 13–5, offset 4–0.
export const EKS_K26: Format = { adressebit: 32, kapasitet: 32 * 1024, blokk: 32, veier: 2 };
// D24 oppgave 5.2: 32 KiB direktetilordnet, 4 byte blokker, 32-bit adresser.
export const EKS_D24: Format = { adressebit: 32, kapasitet: 32 * 1024, blokk: 4, veier: 1 };

// Matrisesnutter fra 22K oppgave 4. Matrisene er 4×4 floats, x ligger først i minnet og y etter.
// Snutt 1 går kolonnevis, og snutt 2 går radvis. Begge leser y og skriver x for hvert element.
export function matrisesnutt(snutt: 1 | 2): Tilgang[] {
  const seq: Tilgang[] = [];
  const yBase = 16;
  const ytre = snutt === 1 ? "j" : "i";
  for (let a = 0; a < 4; a++) {
    for (let c = 0; c < 4; c++) {
      const i = ytre === "j" ? c : a;
      const j = ytre === "j" ? a : c;
      seq.push({ adr: yBase + i * 4 + j, type: "L" });
      seq.push({ adr: i * 4 + j, type: "S" });
    }
  }
  return seq;
}

// Blokkeringen i matrisemultiplikasjon: C = A·B i n×n, med blokkstørrelse b. Gir tilgangene i programrekkefølge.
export function matrisemultiplikasjon(n: number, blokk?: number): Tilgang[] {
  const A = 0;
  const B = n * n;
  const C = 2 * n * n;
  const seq: Tilgang[] = [];
  const bs = blokk ?? n;
  for (let ii = 0; ii < n; ii += bs) {
    for (let jj = 0; jj < n; jj += bs) {
      for (let kk = 0; kk < n; kk += bs) {
        for (let i = ii; i < Math.min(ii + bs, n); i++) {
          for (let j = jj; j < Math.min(jj + bs, n); j++) {
            for (let k = kk; k < Math.min(kk + bs, n); k++) {
              seq.push({ adr: A + i * n + k, type: "L" });
              seq.push({ adr: B + k * n + j, type: "L" });
              seq.push({ adr: C + i * n + j, type: "L" });
              seq.push({ adr: C + i * n + j, type: "S" });
            }
          }
        }
      }
    }
  }
  return seq;
}
