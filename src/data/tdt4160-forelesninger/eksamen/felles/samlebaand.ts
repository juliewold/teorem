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
