import { IndexChip, ValueChip } from "../visninger/Brikker";
import { chip, EDGE, roleColour } from "./farger";

type Point = { x: number; y: number };

/** A node in a tree, centred on the point. */
export function TreeNode({ x, y, size, role, text, fs, opacity }: Point & { size: number; role: string; text: string; fs: number; opacity?: number }) {
  return <ValueChip round x={x - size / 2} y={y - size / 2} w={size} h={size} look={chip(role)} text={text} fs={fs} opacity={opacity} />;
}

/** The name of a variable, next to what it points to. */
export function Pointer({ x, y, name }: Point & { name: string }) {
  return <IndexChip x={x} y={y} w={30} h={20} look={chip(name)} text={name} fs={13} />;
}

/** The pointers x and y above a node. There is room for both when they point to the same node. */
export function PointersAbove({ x, y, at }: { x: number | null; y?: number | null; at: (key: number) => Point }) {
  const atX = x === null ? null : at(x), atY = y == null ? null : at(y);
  return (
    <>
      {atX && <Pointer x={atX.x - 34} y={atX.y - 22} name="x" />}
      {atY && <Pointer x={atY.x + 6} y={atY.y - 22} name="y" />}
    </>
  );
}

/** An edge from the parent to the child. It is blue on the path. */
export function TreeEdge({ from, to, onPath = false, pathColour = roleColour("ptr") }: { from: Point; to: Point; onPath?: boolean; pathColour?: string }) {
  return <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={onPath ? pathColour : EDGE} strokeWidth={onPath ? 3.5 : 1.6} />;
}
