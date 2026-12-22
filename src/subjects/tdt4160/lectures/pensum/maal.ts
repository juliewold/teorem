// Læringsmålene i pensumoppsummeringen, samlet per underemne (T1.1–T7.3). Ordlyden og lenkene kommer fra laeringsmal.ts,
// som er den ene datakilden for læringsmålene i TDT4160. Her grupperes de bare per underemne, og hvert mål får lenker til
// temaene der det undervises.
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";

export type TemaLenke = { lec: string; tema: number; etikett: string };
export type MaalVisning = { kode: string; tekst: string; delvis?: string; lenker: TemaLenke[] };

// Kort navn for forelesningene, slik de står i semesterplanen.
export const FORELESNING_NAVN: Record<string, string> = {
  f1: "F1", f2: "F2", e1: "E1", f3: "F3", f4: "F4", e2: "E2", f5: "F5", f6: "F6", f7: "F7",
  f8: "F8", f9: "F9", f10: "F10", f11: "F11", f12: "F12",
};

// Temaene i hver forelesning, med delkoden og tittelen. Tema-ID-ene er de samme som i temaer.ts i hver forelesning.
export const TEMA_ETIKETT: Record<string, Record<number, string>> = {
  f1: { 1: "1.1 Datamaskintyper", 2: "1.2 Under overflaten" },
  f2: { 1: "1.3 Ytelse", 2: "1.4 Parallelle datamaskiner", 3: "2.1 Instruksjonssett", 4: "2.2 Heltall og logikk" },
  e1: { 1: "2.2 Binær addisjon", 2: "3.2 Logiske porter", 3: "3.2 Boolsk algebra", 4: "3.2 Multiplekser og dekoder" },
  f3: { 1: "2.1 Koding og formater", 2: "2.1 Beslutninger", 3: "2.3 Funksjonskall", 4: "2.4 Tekst og oppstart" },
  f4: { 1: "3.1 Komponentene", 2: "3.1 Datastien", 3: "3.1 Kontrollenheten", 4: "3.1 Eksamensoppgaver" },
  e2: { 1: "4.2 SR-lås og D-lås", 2: "4.2 D-vippe og kritisk sti", 3: "4.2 Registre", 4: "4.2 Tilstandsmaskiner" },
  f5: { 1: "3.3 ALU-en", 2: "3.3 Addisjon", 3: "3.3 Subtraksjon og overflyt", 4: "3.3 ALU-kontroll", 5: "3.3 Multiplikasjon og SIMD", 6: "3.3 Fixed point" },
  f6: { 1: "3.3 Hvorfor flyttall", 2: "3.3 IEEE 754", 3: "3.3 Regning med flyttall", 4: "4.1 Flersykelprosessoren", 5: "4.1 Kontrollordet", 6: "4.2 Ytelse og kritisk sti" },
  f7: { 1: "5.1 Samlebånd og ytelse", 2: "5.1 De fem stegene", 3: "5.1 Tidsdiagrammet", 4: "5.1 Kontrollsignaler", 5: "5.1 Klokke, CPI og speedup", 6: "5.1 Avhengigheter og farer" },
  f8: { 1: "5.1 Datafarer", 2: "5.1 Videresending", 3: "5.1 Videresendingsenheten", 4: "5.1 Stans og load-use", 5: "5.1 Kontrollfarer", 6: "5.2 Unntak og avbrudd" },
  f9: { 1: "5.3 Parallellitet", 2: "5.3 Register renaming", 3: "5.2 ROB og issue buffer", 4: "5.2 Spekulasjon", 5: "5.3 CPI, IPC og speedup", 6: "6.1 Lokalitet" },
  f10: { 1: "6.2 Minneteknologier", 2: "6.1 Adresser og linjer", 3: "6.1 Direktetilordnet hurtigbuffer", 4: "6.1 Assosiativitet", 5: "6.1 Skriving", 6: "6.1 Aksesstid og flere nivåer", 7: "6.1 Lokalitet og blokkering" },
  f11: { 1: "6.3 Virtuelle adresser", 2: "6.3 Sidetabellen", 3: "6.3 TLB", 4: "6.3 Sidefeil", 5: "6.3 Ytelse og virtuelle maskiner" },
  f12: { 1: "7.1 Parallellitet og Flynn", 2: "7.1 Amdahl og skalering", 3: "7.2 Multiprosessorer", 4: "7.2 Cachekoherens", 5: "7.3 CPU, GPU og akseleratorer", 6: "7.1 Roofline" },
};

// Parafraser i laeringsmal.ts som dekker samme offisielle mål som en annen oppføring med offisiell ordlyd.
// Filtreres bare her, så forelesningene som bruker laeringsmal.ts ikke endres.
const SKJULT_PARAFRASE = new Set([
  "Studenten skal forstå hvordan vi konstruerer et direktetilordnet hurtigbuffer, og hvordan det kan utvides til blokker med mer enn ett ord.",
]);

// Ekstra lenker til temaer som underviser en del av et mål, men som ikke står i laeringsmal.ts. Legges til her,
// så forelesningene som bruker laeringsmal.ts ikke endres. Målet om instruksjoner i minnet er undervist i F3 tema 4 («Tekst og oppstart»).
const EKSTRA_LENKER: Record<string, { lec: string; tema: number }[]> = {
  "Studenten forstår hvordan instruksjoner lagres i minnet og hvordan dette utnyttes til å implementere kontrollflyt.": [{ lec: "f3", tema: 4 }],
};

// Alle læringsmål med en gitt kode (for eksempel «T2.2»). Samme ordlyd i flere forelesninger slås sammen til ett mål.
export function maalForKode(kode: string): MaalVisning[] {
  const funnet = new Map<string, MaalVisning>();
  const alle = Object.entries(LAERINGSMAL_FOR_FORELESNING).flatMap(([lec, liste]) => liste.map(mal => ({ lec, mal })))
    .filter(({ mal }) => mal.kode === kode && !SKJULT_PARAFRASE.has(mal.tekst));
  const nummer = (lec: string) => Number(lec.replace(/\D/g, ""));
  for (const { lec, mal } of alle) {
    // En delvis behandling i en tidligere forelesning, der målet blir fullt dekket senere, peker bare til den delvise
    // undervisningen. Slike lenker hoppes over. Utvidelser i senere forelesninger (for eksempel F11 for T6.1) beholdes.
    const dekketSenere = !!mal.delvis && alle.some(o => o.mal.tekst === mal.tekst && !o.mal.delvis && nummer(o.lec) > nummer(lec));
    if (dekketSenere) continue;
    const eksisterende = funnet.get(mal.tekst);
    const lenker = mal.temaer.map(tema => ({ lec, tema, etikett: TEMA_ETIKETT[lec]?.[tema] ?? "" }));
    if (eksisterende) {
      for (const lenke of lenker) {
        if (!eksisterende.lenker.some(x => x.lec === lenke.lec && x.tema === lenke.tema)) eksisterende.lenker.push(lenke);
      }
      if (!eksisterende.delvis && mal.delvis) eksisterende.delvis = mal.delvis;
    } else {
      funnet.set(mal.tekst, { kode: mal.kode, tekst: mal.tekst, delvis: mal.delvis, lenker });
    }
  }
  for (const [tekst, ekstra] of Object.entries(EKSTRA_LENKER)) {
    const mal = funnet.get(tekst);
    if (!mal) continue;
    for (const { lec, tema } of ekstra) {
      if (!mal.lenker.some(x => x.lec === lec && x.tema === tema)) mal.lenker.push({ lec, tema, etikett: TEMA_ETIKETT[lec]?.[tema] ?? "" });
    }
  }
  return [...funnet.values()];
}
