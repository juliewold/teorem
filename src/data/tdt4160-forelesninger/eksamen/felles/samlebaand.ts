import type { FigurTrinn, Markering } from "./figurer";
import { FIGURFARGE as F } from "./figurfarger";

// Stegvis gjennomgang av en femstegs samlebåndsprosessor (IF, ID, EX, MEM, WB).
// Koordinatene er i pikslene til den originale figuren. Videresendings- og stallbanene er våre egne markeringer.
type Boks = { x: number; y: number; w: number; h: number };
type Punkter = [number, number][];

export type SamlebaandKoordinater = {
  bredde: number;
  hoyde: number;
  pc: Boks; imem: Boks; ifid: Boks; reg: Boks; idex: Boks; alu: Boks; exmem: Boks; dmem: Boks; memwb: Boks; regWb: Boks;
  pcTilImem: Punkter; imemTilIfid: Punkter; ifidTilReg: Punkter; regTilIdex: Punkter; idexTilAlu: Punkter;
  aluTilExmem: Punkter; exmemTilDmem: Punkter; dmemTilMemwb: Punkter; memwbTilRegWb: Punkter;
  videresendingExmem: Punkter; videresendingMemwb: Punkter;
};

export function samlebaandTrinn(k: SamlebaandKoordinater): FigurTrinn[] {
  const pil = (punkter: Punkter, farge: string): Markering => ({ form: "pil", punkter, farge });
  const boks = (b: Boks, farge: string): Markering => ({ form: "boks", ...b, farge });
  return [
    {
      tittel: "IF: hent instruksjonen",
      forklaring: "PC gir adressen til instruksjonscachen. Instruksjonen lagres i IF/ID og flyttes videre ved neste klokkeflanke.",
      markeringer: [boks(k.pc, F.blaa), boks(k.imem, F.blaa), boks(k.ifid, F.blaa), pil(k.pcTilImem, F.blaa), pil(k.imemTilIfid, F.blaa)],
    },
    {
      tittel: "ID: les registrene",
      forklaring: "Instruksjonen dekodes og registerfila leses. Verdiene lagres i ID/EX.",
      markeringer: [boks(k.ifid, F.gronn), boks(k.reg, F.gronn), boks(k.idex, F.gronn), pil(k.ifidTilReg, F.gronn), pil(k.regTilIdex, F.gronn)],
    },
    {
      tittel: "EX: ALU regner",
      forklaring: "ALU regner ut resultatet fra verdiene i ID/EX. Resultatet lagres i EX/MEM.",
      markeringer: [boks(k.idex, F.oransje), boks(k.alu, F.oransje), boks(k.exmem, F.oransje), pil(k.idexTilAlu, F.oransje), pil(k.aluTilExmem, F.oransje)],
    },
    {
      tittel: "MEM: dataminnet",
      forklaring: "Ved lw leses dataminnet, og ved sw skrives det. Resultatet går videre til MEM/WB.",
      markeringer: [boks(k.exmem, F.lilla), boks(k.dmem, F.lilla), boks(k.memwb, F.lilla), pil(k.exmemTilDmem, F.lilla), pil(k.dmemTilMemwb, F.lilla)],
    },
    {
      tittel: "WB: skriv tilbake",
      forklaring: "Verdien skrives til registerfila. Skriving skjer i første halvdel av klokkesyklusen, og lesing i andre halvdel av ID.",
      markeringer: [boks(k.memwb, F.rod), boks(k.regWb, F.rod), pil(k.memwbTilRegWb, F.rod)],
    },
    {
      tittel: "Videresending",
      forklaring: "Hvis en instruksjon trenger en verdi som ennå ikke er skrevet, hentes den fra EX/MEM eller MEM/WB i stedet for registerfila.",
      markeringer: [boks(k.alu, F.rod), pil(k.videresendingExmem, F.rod), pil(k.videresendingMemwb, F.rod)],
    },
  ];
}

// Stegvis gjennomgang av videresending og faredeteksjon (Forwarding unit og Hazard detection unit).
// Brukes på figurer med videresendingsenhet. Koordinatene er i pikslene til den originale figuren.
export type VideresendingKoordinater = {
  bredde: number;
  hoyde: number;
  pc: Boks; ifid: Boks; hazard: Boks; bobleMux: Boks; idex: Boks; muxA: Boks; muxB: Boks; alu: Boks;
  exmem: Boks; memwb: Boks; fwd: Boks;
  hazardTilPc: Punkter; hazardTilIfid: Punkter; hazardTilBoble: Punkter; idexMemreadTilHazard: Punkter;
  exmemRdTilFwd: Punkter; exmemWbTilFwd: Punkter; fwdTilMuxA: Punkter; fwdTilMuxB: Punkter; muxAUt: Punkter;
  memwbRdTilFwd: Punkter; memwbWbTilFwd: Punkter; memwbTilMuxB: Punkter; muxBUt: Punkter;
};

export function videresendingTrinn(k: VideresendingKoordinater): FigurTrinn[] {
  const pil = (punkter: Punkter, farge: string): Markering => ({ form: "pil", punkter, farge });
  const boks = (b: Boks, farge: string): Markering => ({ form: "boks", ...b, farge });
  return [
    {
      tittel: "Videresending av x1 (linje 11 til 12)",
      forklaring: "Linje 12 trenger x1 rett etter at linje 11 har regnet den ut. Verdien ligger i EX/MEM. Videresendingsenheten velger den i ALU-multiplekseren i stedet for registerfila.",
      markeringer: [boks(k.exmem, F.oransje), boks(k.fwd, F.oransje), boks(k.muxA, F.oransje), boks(k.alu, F.oransje), pil(k.exmemRdTilFwd, F.oransje), pil(k.fwdTilMuxA, F.oransje), pil(k.muxAUt, F.oransje)],
    },
    {
      tittel: "Stall ved les-bruk-fare (linje 8 til 9)",
      forklaring: "Linje 8 er en lw, og verdien er først klar i slutten av MEM. Videresending rekker ikke. Faredeteksjonsenheten stanser PC og IF/ID og setter en boble inn i ID/EX.",
      markeringer: [boks(k.hazard, F.rod), boks(k.ifid, F.rod), boks(k.bobleMux, F.rod), boks(k.idex, F.rod), pil(k.idexMemreadTilHazard, F.rod), pil(k.hazardTilPc, F.rod), pil(k.hazardTilIfid, F.rod), pil(k.hazardTilBoble, F.rod)],
    },
    {
      tittel: "Videresending av x7 etter stallen",
      forklaring: "Når linje 8 er i MEM/WB, er x7 klar. Videresendingsenheten henter den derfra inn til ALU, og linje 9 kan kjøres.",
      markeringer: [boks(k.memwb, F.lilla), boks(k.fwd, F.lilla), boks(k.muxB, F.lilla), boks(k.alu, F.lilla), pil(k.memwbRdTilFwd, F.lilla), pil(k.fwdTilMuxB, F.lilla), pil(k.memwbTilMuxB, F.lilla), pil(k.muxBUt, F.lilla)],
    },
  ];
}
