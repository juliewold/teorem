import { eksempelOppslag, type Utfall } from "./lec11-logikk";
import { UTFALL_FARGE, type UtfallStil } from "./lec11-farger";

// Stegene i oppslaget gjennom systemet. Figuren og simuleringen bruker disse, så antall steg og tider er like i begge.
// Tidene og verdiene kommer fra eksempelOppslag, og er derfor de samme som i testene.

export type NodeNavn = "cpu" | "tlb" | "side" | "hb" | "minne" | "disk";

export type Trinn = { tittel: string; tid?: number; tekst: string; piler: string[]; noder: NodeNavn[]; farge: UtfallStil };

export function lagTrinn(utfall: Utfall): { trinn: Trinn[]; e: ReturnType<typeof eksempelOppslag> } {
  const e = eksempelOppslag(utfall);
  const tid = (navn: string) => e.skritt.find(s => s.navn === navn)?.tid ?? 0;
  const treff = utfall === "treff";
  const sidefeil = utfall === "sidefeil";
  const trinn: Trinn[] = [];
  trinn.push({
    tittel: "TLB", tid: tid("TLB"),
    tekst: treff ? `Treff: VPN ${e.vpn} finnes i TLB-en og gir ramme ${e.ramme}.` : `Bom: VPN ${e.vpn} finnes ikke i TLB-en.`,
    piler: ["a1"], noder: ["cpu", "tlb"],
    farge: treff ? UTFALL_FARGE.treff : UTFALL_FARGE.tlbBom,
  });
  if (!treff) {
    trinn.push({
      tittel: "Sidetabell", tid: tid("Sidetabell"),
      tekst: sidefeil ? `Rad ${e.vpn} har gyldig = 0. Siden er ikke i minnet.` : `Rad ${e.vpn} gir ramme ${e.ramme}, og gyldig = 1.`,
      piler: sidefeil ? ["a3"] : ["a3", "a4"], noder: ["tlb", "side"],
      farge: sidefeil ? UTFALL_FARGE.sidefeil : UTFALL_FARGE.tlbBom,
    });
    if (sidefeil) {
      trinn.push({
        tittel: "Disk", tid: tid("Disk"),
        tekst: `Side ${e.vpn} hentes fra disk til ramme ${e.ramme}.`,
        piler: ["a7"], noder: ["disk", "minne"], farge: UTFALL_FARGE.sidefeil,
      });
      trinn.push({
        tittel: "Oppdatering", tid: 0,
        tekst: "Sidetabellen og TLB-en oppdateres, og instruksjonen kjøres på nytt.",
        piler: ["a4"], noder: ["side", "tlb"], farge: UTFALL_FARGE.sidefeil,
      });
    }
  }
  trinn.push({
    tittel: "Hurtigbuffer", tid: tid("Hurtigbuffer"),
    tekst: treff
      ? `Linje ${e.indeks} har samme tag. Byte ${e.blokk} i blokka er ${e.data}.`
      : `Linje ${e.indeks} har en annen tag. Blokka må hentes fra hovedminnet.`,
    piler: treff ? ["a5", "a8"] : ["a5"], noder: treff ? ["tlb", "hb", "cpu"] : ["tlb", "hb"],
    farge: treff ? UTFALL_FARGE.treff : UTFALL_FARGE.cacheBom,
  });
  if (!treff) {
    trinn.push({
      tittel: "Hovedminne", tid: tid("Hovedminne"),
      tekst: `Blokka hentes inn i linje ${e.indeks}. Byte ${e.blokk} er ${e.data}.`,
      piler: ["a6"], noder: ["hb", "minne"], farge: UTFALL_FARGE.cacheBom,
    });
  }
  // Tiden legges til i hvert steg, og den samlede tiden står til slutt, så regnestykket kan følges.
  for (const t of trinn) if ((t.tid ?? 0) > 0) t.tekst += ` Tid: ${t.tid} sykler.`;
  const siste = trinn[trinn.length - 1];
  const tider = e.skritt.filter(s => s.tid > 0).map(s => s.tid);
  if (tider.length > 1) siste.tekst += ` Samlet: ${tider.join(" + ")} = ${e.totalt} sykler.`;
  return { trinn, e };
}
