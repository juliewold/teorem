import type { Component } from "./dfssteg";
import { COMPONENT_COLOURS } from "./farger";
import type { Places } from "./graf";
import type { NodeGroup } from "./GrafFigur";

/** A component as a coloured group in the figure. */
export const componentGroup = ({ number, members }: Component, places: Places, look: Pick<NodeGroup, "halo" | "opacity"> = {}): NodeGroup => ({
  pts: members.map(x => ({ x: places[x][0], y: places[x][1] })), color: COMPONENT_COLOURS[(number - 1) % COMPONENT_COLOURS.length], ...look,
});
