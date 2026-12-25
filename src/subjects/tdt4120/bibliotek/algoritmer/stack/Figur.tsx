import { Arrows, Box, Frame, PlaceNumber, Tag } from "../../datastrukturer/Deler";
import { BOX } from "../../datastrukturer/mal";
import type { StackStep } from "./steg";

const X = 44, WIDTH = 300, HEIGHT = 292;

/** The stack, with place 1 at the bottom and x above it. */
export function StackFigure({ step: { cells, top, x, arrow } }: { step: StackStep }) {
  const slotY = (place: number) => 58 + (cells.length - place) * 52, middle = X + 20;
  const paths = arrow === "in" ? [{ d: `M ${middle} 46 L ${middle} ${slotY(top) - 6}` }]
    : arrow === "out" ? [{ d: `M ${middle} ${slotY(top + 1) - 6} L ${middle} 46` }] : [];
  return (
    <>
      {cells.map((_, i) => <PlaceNumber key={i} left={0} top={slotY(i + 1) + 12} width={28} textAlign="right">{i + 1}</PlaceNumber>)}
      {x && <Box x={X} y={0} {...x} />}
      {x && <Tag x={X + BOX + 10} y={12} role="key">x</Tag>}
      {cells.map((cell, i) => <Box key={i} x={X} y={slotY(i + 1)} {...cell} />)}
      {top > 0 && <Frame x={X} y={slotY(top)} role="pointer" />}
      <Tag x={X + BOX + 10} y={top > 0 ? slotY(top) + 12 : slotY(1) + BOX + 8} role="pointer">top</Tag>
      <Arrows width={WIDTH} height={HEIGHT} id="st-arr" paths={paths} />
    </>
  );
}
