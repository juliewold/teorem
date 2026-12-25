import type { DrawnGraph } from "../../graftraversering/graf";

/** What must be put on before what. The numbers stand where no arrow goes. */
export const CLOTHES: DrawnGraph = {
  nodes: ["skjorte", "slips", "jakke", "belte", "klokke", "truse", "bukse", "sko", "sokker"],
  edges: [["skjorte", "slips"], ["skjorte", "belte"], ["slips", "jakke"], ["belte", "jakke"], ["truse", "bukse"], ["truse", "sko"], ["bukse", "sko"], ["bukse", "belte"], ["sokker", "sko"]],
  places: { skjorte: [50, 60], slips: [160, 60], jakke: [270, 60], belte: [160, 130], klokke: [270, 130], truse: [50, 200], bukse: [270, 200], sokker: [50, 270], sko: [160, 270] },
  beside: { skjorte: "above", slips: "above", jakke: "above", belte: "below", klokke: "right", truse: "above", bukse: "right", sokker: "above", sko: "below" },
  width: 380, height: 320, radius: 25,
};
