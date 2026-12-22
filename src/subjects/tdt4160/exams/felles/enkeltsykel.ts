import type { FigurTrinn, Markering } from "./figurer";
import { FIGURFARGE as F } from "./figurfarger";

// Stegvis gjennomgang av den enkeltsykliske datastien. Koordinatene er i pikslene til den originale figuren.
// Hver figurvariant har sine egne koordinater, målt fra bildet. Stegene er de samme for alle variantene.
type Boks = { x: number; y: number; w: number; h: number };
type Punkter = [number, number][];

export type EnkeltsyklusKoordinater = {
  bredde: number;
  hoyde: number;
  pc: Boks; imem: Boks; reg: Boks; alusrc: Boks; alu: Boks; dmem: Boks; mtr: Boks; immgen: Boks; aluctrl: Boks; pcsrc: Boks;
  pcTilImem: Punkter;
  rs1: Punkter; rs2: Punkter; rd: Punkter; imm: Punkter; aluctl: Punkter;
  rd1: Punkter; rd2: Punkter; aluSrcUt: Punkter;
  aluResultat: Punkter; minneLes: Punkter; tilbakeskriving: Punkter;
  pcAdd4Inn: Punkter; pcAdd4Ut: Punkter; pcTilbake: Punkter;
};

export function enkeltsyklusTrinn(k: EnkeltsyklusKoordinater): FigurTrinn[] {
  const pil = (punkter: Punkter, farge: string): Markering => ({ form: "pil", punkter, farge });
  const boks = (b: Boks, farge: string): Markering => ({ form: "boks", ...b, farge });
  return [
    {
      tittel: "Hent instruksjonen",
      forklaring: "PC inneholder adressen til instruksjonen. Den sendes til instruksjonsminnet, som gir ut de 32 bitene i instruksjonen.",
      markeringer: [boks(k.pc, F.blaa), boks(k.imem, F.blaa), pil(k.pcTilImem, F.blaa)],
    },
    {
      tittel: "Del instruksjonen i felter",
      forklaring: "Bitfeltene går til registerfila (rs1, rs2 og rd), til Imm Gen som lager konstanten, og til ALU control.",
      markeringer: [
        pil(k.rs1, F.gronn), pil(k.rs2, F.gronn), pil(k.rd, F.gronn), pil(k.imm, F.gronn), pil(k.aluctl, F.gronn),
        boks(k.reg, F.gronn), boks(k.immgen, F.gronn), boks(k.aluctrl, F.gronn),
      ],
    },
    {
      tittel: "Les registrene og velg ALU-innganger",
      forklaring: "Registerfila gir ut Read data 1 og Read data 2. ALUSrc velger om ALU får Read data 2 eller konstanten fra Imm Gen.",
      markeringer: [pil(k.rd1, F.oransje), pil(k.rd2, F.oransje), pil(k.aluSrcUt, F.oransje), boks(k.reg, F.oransje), boks(k.alusrc, F.oransje)],
    },
    {
      tittel: "ALU regner ut",
      forklaring: "For sub og slt er ALU-resultatet verdien som skal skrives til registeret. For lw og sb er det minneadressen.",
      markeringer: [boks(k.alu, F.oransje), pil(k.aluResultat, F.oransje)],
    },
    {
      tittel: "Minne og tilbakeskriving",
      forklaring: "Ved lw leses verdien fra dataminnet. MemtoReg velger om det som skrives til registerfila er ALU-resultatet eller minnedata.",
      markeringer: [boks(k.dmem, F.lilla), boks(k.mtr, F.lilla), pil(k.minneLes, F.lilla), pil(k.tilbakeskriving, F.lilla)],
    },
    {
      tittel: "Neste PC",
      forklaring: "Vanlige instruksjoner gir PC + 4. Ved beq velger PCSrc hoppadressen når grenen er tatt, ellers PC + 4.",
      markeringer: [boks(k.pc, F.blaa), boks(k.pcsrc, F.blaa), pil(k.pcAdd4Inn, F.blaa), pil(k.pcAdd4Ut, F.blaa), pil(k.pcTilbake, F.blaa)],
    },
  ];
}
