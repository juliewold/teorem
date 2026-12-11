// Modellen for virtuelt minne i forelesning 11 (T6.3). Alle figurer, simuleringer og eksamenskort bruker disse funksjonene.
// Verdiene i eksemplene er hentet fra eksamensfasitene eller lærebokens figurer, og testes i tests/tdt4160-forelesning-11.test.mjs.

// Et oppsett består av adressebredden, sidestørrelsen og størrelsen på det fysiske minnet, alle i byte eller bit.
export type Oppsett = { adressebit: number; sidestorrelse: number; fysiskStorrelse: number };

export type Beregning = {
  gyldig: boolean;
  offsetBit: number; // lavest i adressen, og uendret ved oversettelse
  vpnBit: number; // virtuelt sidenummer (VPN)
  ppnBit: number; // fysisk sidenummer (PPN), eller rammenummer
  antallVirtuelleSider: number;
  antallRammer: number;
  rader: number; // én rad per virtuell side
  bitPerRad: number; // PPN og kontrollbit
  byttePerRad: number; // radene avrundes opp til hele byte
  tabellBytes: number;
};

const erToPotens = (n: number) => Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;
const log2 = (n: number) => Math.round(Math.log2(n));

// Beregner adressedelene og størrelsen på sidetabellen. kontrollBit er bit per rad som ikke er PPN, for eksempel gyldig og dirty.
export function beregnOppsett(o: Oppsett, kontrollBit = 0): Beregning {
  const ugyldig: Beregning = {
    gyldig: false, offsetBit: 0, vpnBit: 0, ppnBit: 0, antallVirtuelleSider: 0, antallRammer: 0, rader: 0, bitPerRad: 0, byttePerRad: 0, tabellBytes: 0,
  };
  if (!erToPotens(o.sidestorrelse) || !erToPotens(o.fysiskStorrelse) || o.adressebit <= 0) return ugyldig;
  const offsetBit = log2(o.sidestorrelse);
  const vpnBit = o.adressebit - offsetBit;
  if (vpnBit < 0) return ugyldig;
  const antallRammer = o.fysiskStorrelse / o.sidestorrelse;
  const ppnBit = log2(antallRammer);
  const bitPerRad = ppnBit + kontrollBit;
  const byttePerRad = Math.ceil(bitPerRad / 8);
  const rader = 2 ** vpnBit;
  return {
    gyldig: true, offsetBit, vpnBit, ppnBit, antallVirtuelleSider: rader, antallRammer, rader, bitPerRad, byttePerRad, tabellBytes: rader * byttePerRad,
  };
}

// Deler en virtuell adresse i VPN og offset. Adressen må være innenfor adressebredden.
export function delAdresse(o: Oppsett, adresse: number): { vpn: number; offset: number } {
  if (!Number.isInteger(adresse) || adresse < 0 || adresse >= 2 ** o.adressebit) {
    throw new RangeError(`adressen ${adresse} er utenfor ${o.adressebit} bit`);
  }
  return { vpn: Math.floor(adresse / o.sidestorrelse), offset: adresse % o.sidestorrelse };
}

// En rad i sidetabellen. Rammen er null når siden ikke ligger i fysisk minne (gyldig = false).
export type Side = { ramme: number | null; gyldig: boolean; dirty?: boolean; ref?: boolean; skrivbar?: boolean };
export type Sidetabell = Side[];

// Oversetter en virtuell adresse. Offset blir stående uendret, og bare sidenummeret byttes ut.
export type Oversettelse = {
  adresse: number;
  vpn: number;
  offset: number;
  ramme: number | null;
  fysisk: number | null;
  sidefeil: boolean;
};

export function oversett(o: Oppsett, tabell: Sidetabell, adresse: number): Oversettelse {
  const { vpn, offset } = delAdresse(o, adresse);
  const rad = tabell[vpn];
  if (!rad || !rad.gyldig || rad.ramme === null) {
    return { adresse, vpn, offset, ramme: null, fysisk: null, sidefeil: true };
  }
  return { adresse, vpn, offset, ramme: rad.ramme, fysisk: rad.ramme * o.sidestorrelse + offset, sidefeil: false };
}

// Bygger en sidetabell fra et kart over virtuell side til ramme. Sider som ikke står i kartet, er ikke i minnet.
export function lagSidetabell(o: Oppsett, kart: Record<number, number>): Sidetabell {
  const tabell: Sidetabell = [];
  for (let v = 0; v < 2 ** (o.adressebit - log2(o.sidestorrelse)); v++) {
    const ramme = kart[v];
    tabell.push(ramme === undefined ? { ramme: null, gyldig: false } : { ramme, gyldig: true });
  }
  return tabell;
}

// ---- TLB: fullt assosiativ, med LRU ved erstatning ----

export type TlbSteg = {
  vpn: number;
  utfall: "treff" | "bom" | "sidefeil";
  ramme: number | null; // rammen som brukes, eller som blir lagt inn
  kastet: number | null; // VPN som blir kastet ut av TLB-en, hvis noen
  tlb: number[]; // VPN-ene i TLB-en etter steget, eldst først
};

// Kjører en sekvens av virtuelle sidenummer gjennom en fullt assosiativ TLB med LRU-erstatning.
// Ved sidefeil blir siden ikke lagt i TLB-en. Den blir lagt inn når den er hentet fra disk.
export function kjorTlb(kapasitet: number, tabell: Sidetabell, sekvens: number[]): {
  steg: TlbSteg[];
  treff: number;
  bom: number;
  sidefeil: number;
  treffrate: number;
} {
  const tlb: { vpn: number; ramme: number }[] = []; // eldst først, nyest sist
  const steg: TlbSteg[] = [];
  let treff = 0;
  let bom = 0;
  let sidefeil = 0;
  for (const vpn of sekvens) {
    const i = tlb.findIndex(e => e.vpn === vpn);
    if (i >= 0) {
      const [e] = tlb.splice(i, 1);
      tlb.push(e);
      treff++;
      steg.push({ vpn, utfall: "treff", ramme: e.ramme, kastet: null, tlb: tlb.map(x => x.vpn) });
      continue;
    }
    const rad = tabell[vpn];
    if (!rad || !rad.gyldig || rad.ramme === null) {
      sidefeil++;
      steg.push({ vpn, utfall: "sidefeil", ramme: null, kastet: null, tlb: tlb.map(x => x.vpn) });
      continue;
    }
    bom++;
    let kastet: number | null = null;
    if (tlb.length >= kapasitet) {
      kastet = tlb.shift()!.vpn;
    }
    tlb.push({ vpn, ramme: rad.ramme });
    steg.push({ vpn, utfall: "bom", ramme: rad.ramme, kastet, tlb: tlb.map(x => x.vpn) });
  }
  const totalt = treff + bom + sidefeil;
  return { steg, treff, bom, sidefeil, treffrate: totalt === 0 ? 0 : treff / totalt };
}

// ---- Sidefeil og utkasting av sider fra fysisk minne ----

export type SidefeilSteg = {
  vpn: number;
  skriv: boolean;
  utfall: "i minnet" | "sidefeil";
  ramme: number;
  kastet: number | null; // side som blir kastet ut av minnet
  skrevetTilDisk: boolean; // true når den utkastede siden var dirty
  rammer: (number | null)[]; // innholdet i hver ramme etter steget
};

// Sidefeil med LRU-erstatning i et fysisk minne med et gitt antall rammer.
// Skriving setter dirty-bit. En dirty side må skrives til disk før rammen kan brukes om igjen.
export function kjorSidefeil(antallRammer: number, sekvens: { vpn: number; skriv?: boolean }[]): SidefeilSteg[] {
  const rammer: (number | null)[] = Array.from({ length: antallRammer }, () => null);
  const dirty = new Map<number, boolean>();
  const sist = new Map<number, number>(); // VPN -> tidspunkt for siste bruk
  const steg: SidefeilSteg[] = [];
  sekvens.forEach((s, t) => {
    const skriv = s.skriv ?? false;
    const i = rammer.indexOf(s.vpn);
    if (i >= 0) {
      sist.set(s.vpn, t);
      if (skriv) dirty.set(s.vpn, true);
      steg.push({ vpn: s.vpn, skriv, utfall: "i minnet", ramme: i, kastet: null, skrevetTilDisk: false, rammer: [...rammer] });
      return;
    }
    let plass = rammer.indexOf(null);
    let kastet: number | null = null;
    let skrevet = false;
    if (plass < 0) {
      // Den siden som er lengst siden sist brukt, blir kastet ut.
      let eldst = Infinity;
      for (let k = 0; k < rammer.length; k++) {
        const v = rammer[k]!;
        const t2 = sist.get(v) ?? -1;
        if (t2 < eldst) {
          eldst = t2;
          plass = k;
        }
      }
      kastet = rammer[plass]!;
      skrevet = dirty.get(kastet) === true;
      dirty.delete(kastet);
      sist.delete(kastet);
    }
    rammer[plass] = s.vpn;
    sist.set(s.vpn, t);
    if (skriv) dirty.set(s.vpn, true);
    steg.push({ vpn: s.vpn, skriv, utfall: "sidefeil", ramme: plass, kastet, skrevetTilDisk: skrevet, rammer: [...rammer] });
  });
  return steg;
}

// ---- Ytelse ----

// Effektiv aksesstid per minneaksess: TLB-tid, sidetabelloppslag ved TLB-bom, sidefeil per aksess og tid for dataaksessen.
// Formelen er EAT = t_TLB + (1 − h) · t_tabell + p · t_feil + t_data.
export function effektivAksesstid(p: {
  tlbTid: number;
  treffrate: number;
  tabellTid: number;
  sidefeilrate: number;
  sidefeilTid: number;
  dataTid: number;
}): number {
  return p.tlbTid + (1 - p.treffrate) * p.tabellTid + p.sidefeilrate * p.sidefeilTid + p.dataTid;
}

// Ledd for ledd i EAT, slik at de kan vises i figuren og i utregningen.
export function eatLedd(p: Parameters<typeof effektivAksesstid>[0]) {
  return [
    { navn: "TLB", verdi: p.tlbTid },
    { navn: "Sidetabell ved TLB-bom", verdi: (1 - p.treffrate) * p.tabellTid },
    { navn: "Sidefeil", verdi: p.sidefeilrate * p.sidefeilTid },
    { navn: "Data", verdi: p.dataTid },
  ];
}

// Ett skritt i oppslaget: navn, tid og hva som skjer.
export type Oppslagsskritt = { navn: string; tid: number; hva: string };

// Oppslaget for én adresse gjennom TLB, sidetabell, hurtigbuffer, hovedminne og disk.
// Tidene er klokkesykler i modellen. Sidefeil legger til tid for disk og oppdatering av tabell og TLB.
export function oppslag(p: {
  tlbTreff: boolean;
  sidetabellGyldig: boolean;
  cacheTreff: boolean;
  tlbTid: number;
  tabellTid: number;
  cacheTid: number;
  minneTid: number;
  diskTid: number;
}): { skritt: Oppslagsskritt[]; totalt: number; sidefeil: boolean } {
  const skritt: Oppslagsskritt[] = [];
  skritt.push({ navn: "TLB", tid: p.tlbTid, hva: p.tlbTreff ? "Treff. Oversettelsen finnes i TLB-en." : "Bom. Oversettelsen må hentes fra sidetabellen." });
  let sidefeil = false;
  if (!p.tlbTreff) {
    skritt.push({ navn: "Sidetabell", tid: p.tabellTid, hva: p.sidetabellGyldig ? "Gyldig rad. Rammen legges inn i TLB-en." : "Ugyldig rad. Sidefeil." });
    if (!p.sidetabellGyldig) {
      sidefeil = true;
      skritt.push({ navn: "Disk", tid: p.diskTid, hva: "Siden hentes fra disk inn i et fysisk minnerom." });
      skritt.push({ navn: "Oppdatering", tid: 0, hva: "Sidetabellen og TLB-en oppdateres, og instruksjonen kjøres på nytt." });
    }
  }
  skritt.push({ navn: "Hurtigbuffer", tid: p.cacheTid, hva: p.cacheTreff ? "Treff. Data hentes fra hurtigbufferen." : "Bom. Blokka må hentes fra hovedminnet." });
  if (!p.cacheTreff) {
    skritt.push({ navn: "Hovedminne", tid: p.minneTid, hva: "Blokka hentes fra hovedminnet inn i hurtigbufferen." });
  }
  const totalt = skritt.reduce((s, x) => s + x.tid, 0);
  return { skritt, totalt, sidefeil };
}

// ---- Sidefeil, TLB og sidetabell i samme modell ----

export type MinneSteg = {
  vpn: number;
  skriv: boolean;
  utfall: "tlb-treff" | "tlb-bom" | "sidefeil";
  ramme: number;
  tlbKastet: number | null; // VPN som blir kastet ut av TLB-en
  utkastet: number | null; // VPN som blir kastet ut av fysisk minne (sidetabellen oppdateres)
  skrevetTilDisk: boolean;
  tlb: number[]; // VPN-ene i TLB-en etter steget, eldst først
  rammer: (number | null)[]; // VPN i hver ramme etter steget
  gyldige: number[]; // VPN-ene som er gyldige i sidetabellen etter steget
};

// Kjører tilgangene gjennom TLB, sidetabell og fysiske rammer. Ved sidefeil oppdateres sidetabellen, og en utkastet side
// fjernes også fra TLB-en. En dirty side skrives til disk før rammen gjenbrukes.
export function kjorMinne(p: { tlbKapasitet: number; antallRammer: number; iMinne: number[] }, sekvens: { vpn: number; skriv?: boolean }[]): MinneSteg[] {
  const rammer: (number | null)[] = Array.from({ length: p.antallRammer }, () => null);
  const gyldig = new Map<number, number>(); // VPN -> ramme
  const dirty = new Set<number>();
  const sist = new Map<number, number>(); // VPN -> siste tidspunkt
  const tlb: number[] = []; // eldst først
  const steg: MinneSteg[] = [];
  p.iMinne.forEach((v, i) => {
    if (i < p.antallRammer) {
      rammer[i] = v;
      gyldig.set(v, i);
    }
  });
  sekvens.forEach((s, t) => {
    const skriv = s.skriv ?? false;
    let utfall: MinneSteg["utfall"];
    let tlbKastet: number | null = null;
    let utkastet: number | null = null;
    let skrevetTilDisk = false;
    let ramme: number;
    if (tlb.includes(s.vpn)) {
      utfall = "tlb-treff";
      tlb.splice(tlb.indexOf(s.vpn), 1);
      tlb.push(s.vpn);
      ramme = gyldig.get(s.vpn)!;
    } else if (gyldig.has(s.vpn)) {
      utfall = "tlb-bom";
      if (tlb.length >= p.tlbKapasitet) tlbKastet = tlb.shift()!;
      tlb.push(s.vpn);
      ramme = gyldig.get(s.vpn)!;
    } else {
      utfall = "sidefeil";
      let plass = rammer.indexOf(null);
      if (plass < 0) {
        // LRU blant rammene: den siden som er lengst siden brukt, blir kastet ut.
        let eldst = Infinity;
        for (let k = 0; k < rammer.length; k++) {
          const v = rammer[k]!;
          const tt = sist.get(v) ?? -1;
          if (tt < eldst) {
            eldst = tt;
            plass = k;
          }
        }
        utkastet = rammer[plass]!;
        skrevetTilDisk = dirty.has(utkastet);
        dirty.delete(utkastet);
        gyldig.delete(utkastet);
        sist.delete(utkastet);
        const ti = tlb.indexOf(utkastet);
        if (ti >= 0) tlb.splice(ti, 1);
      }
      rammer[plass] = s.vpn;
      gyldig.set(s.vpn, plass);
      ramme = plass;
      if (tlb.length >= p.tlbKapasitet) tlbKastet = tlb.shift()!;
      tlb.push(s.vpn);
    }
    sist.set(s.vpn, t);
    if (skriv) dirty.add(s.vpn);
    steg.push({
      vpn: s.vpn, skriv, utfall, ramme, tlbKastet, utkastet, skrevetTilDisk,
      tlb: [...tlb], rammer: [...rammer], gyldige: [...gyldig.keys()].sort((a, b) => a - b),
    });
  });
  return steg;
}

// ---- Hurtigbuffer, og eksemplet som brukes i figurer og simuleringer ----

// Direkte tilordnet hurtigbuffer. Hver linje holder én blokk, og indeksen velger linjen.
export type Hurtigbuffer = { linjer: number; blokkBytes: number };

export type CacheDeling = {
  indeksBit: number;
  blokkBit: number;
  tagBit: number;
  indeks: number;
  blokk: number; // byte i blokka
  tag: number | null;
  fysisk: number | null;
  innenforSide: boolean; // indeks og blokkoffset ligger i sideoffset, og er like før og etter oversettelsen
};

// Deler adressen for en direkte tilordnet hurtigbuffer. Ligger indeks og blokkoffset i sideoffset, kan de leses fra den
// virtuelle adressen mens TLB-en oversetter. Ellers må den fysiske adressen brukes. Taggen er de øverste fysiske bitene.
export function cacheDeling(o: Oppsett, c: Hurtigbuffer, adresse: number, ppn: number | null): CacheDeling {
  if (!erToPotens(o.sidestorrelse) || !erToPotens(o.fysiskStorrelse) || !erToPotens(c.linjer) || !erToPotens(c.blokkBytes)) {
    throw new RangeError("størrelsene må være toerpotenser");
  }
  const offsetBit = log2(o.sidestorrelse);
  const blokkBit = log2(c.blokkBytes);
  const indeksBit = log2(c.linjer);
  const fysisk = ppn === null ? null : ppn * o.sidestorrelse + (adresse % o.sidestorrelse);
  const kilde = fysisk ?? adresse;
  return {
    indeksBit,
    blokkBit,
    tagBit: log2(o.fysiskStorrelse) - indeksBit - blokkBit,
    indeks: Math.floor(kilde / c.blokkBytes) % c.linjer,
    blokk: kilde % c.blokkBytes,
    tag: fysisk === null ? null : Math.floor(fysisk / (c.blokkBytes * c.linjer)),
    fysisk,
    innenforSide: blokkBit + indeksBit <= offsetBit,
  };
}

export type Utfall = "treff" | "tlb-bom" | "sidefeil";

// Eksemplet i figurene: adressen 0x2971 i 16 bit, med 2 kB sider og 8 kB fysisk minne. Siden 5 ligger i ramme 2.
// Hurtigbufferen har 128 linjer med 16 byte, så indeks og blokkoffset er 11 bit, og de ligger i sideoffset.
export const EKSEMPEL = {
  oppsett: { adressebit: 16, sidestorrelse: 2048, fysiskStorrelse: 8192 } as Oppsett,
  cache: { linjer: 128, blokkBytes: 16 } as Hurtigbuffer,
  adresse: 0x2971,
  ramme: 2,
  data: 42, // eksempelverdi for byten på den fysiske adressen, ikke fra eksamen
};

// Tidene er klokkesykler i modellen, og er de samme i simuleringen og i figuren.
export const TIDER_OPPSLAG = { tlbTid: 1, tabellTid: 100, cacheTid: 4, minneTid: 100, diskTid: 1_000_000 };

export const SCENARIER_OPPSLAG: Record<Utfall, { tlbTreff: boolean; sidetabellGyldig: boolean; cacheTreff: boolean }> = {
  treff: { tlbTreff: true, sidetabellGyldig: true, cacheTreff: true },
  "tlb-bom": { tlbTreff: false, sidetabellGyldig: true, cacheTreff: false },
  sidefeil: { tlbTreff: false, sidetabellGyldig: false, cacheTreff: false },
};

// Alle tallene i eksempelet for ett utfall. Figuren viser disse, og testene sjekker dem.
export function eksempelOppslag(utfall: Utfall) {
  const { oppsett, cache, adresse, ramme, data } = EKSEMPEL;
  const { vpn, offset } = delAdresse(oppsett, adresse);
  const d = cacheDeling(oppsett, cache, adresse, ramme);
  const r = oppslag({ ...SCENARIER_OPPSLAG[utfall], ...TIDER_OPPSLAG });
  const fysisk = d.fysisk!;
  return {
    adresse,
    vpn,
    offset,
    ramme,
    fysisk,
    indeks: d.indeks,
    blokk: d.blokk,
    tag: d.tag!,
    blokkStart: fysisk - d.blokk,
    // Taggen som ligger i linja før oppslaget. Den stemmer bare med PPN når blokka allerede er i hurtigbufferen.
    linjeTag: utfall === "treff" ? ramme : 0,
    data,
    skritt: r.skritt,
    totalt: r.totalt,
    sidefeil: r.sidefeil,
  };
}
