// Plass og størrelse for det flytende vinduet. Vinduet holdes alltid innenfor skjermen og under topplinjen,
// så det ikke kan dekke navigasjonen eller bli dratt ut av syne.

export type Rect = { x: number; y: number; width: number; height: number };
export type Viewport = { width: number; height: number; top: number };
/** Hvilken kant eller hvilket hjørne som dras: n, s, e, w eller en kombinasjon. */
export type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export const MIN_WIDTH = 320;
export const MIN_HEIGHT = 320;
const MARGIN = 24;

const between = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

export function clampRect(rect: Rect, view: Viewport): Rect {
  const width = between(rect.width, Math.min(MIN_WIDTH, view.width), view.width);
  const height = between(rect.height, Math.min(MIN_HEIGHT, view.height - view.top), view.height - view.top);
  return {
    width,
    height,
    x: between(rect.x, 0, view.width - width),
    y: between(rect.y, view.top, view.height - height),
  };
}

/** Nede til høyre, der det dekker minst av forelesningsteksten. */
export function defaultRect(view: Viewport): Rect {
  const width = Math.min(520, view.width - 2 * MARGIN);
  const height = Math.min(560, view.height - view.top - 2 * MARGIN);
  return clampRect({ x: view.width - width - MARGIN, y: view.height - height - MARGIN, width, height }, view);
}

export function moveRect(start: Rect, dx: number, dy: number, view: Viewport): Rect {
  return clampRect({ ...start, x: start.x + dx, y: start.y + dy }, view);
}

/** Den motsatte kanten står stille, også når vinduet når minste størrelse eller skjermkanten. */
export function resizeRect(start: Rect, edge: Edge, dx: number, dy: number, view: Viewport): Rect {
  let left = start.x;
  let top = start.y;
  let right = start.x + start.width;
  let bottom = start.y + start.height;
  if (edge.includes("w")) left = between(left + dx, 0, right - MIN_WIDTH);
  if (edge.includes("e")) right = between(right + dx, left + MIN_WIDTH, view.width);
  if (edge.includes("n")) top = between(top + dy, view.top, bottom - MIN_HEIGHT);
  if (edge.includes("s")) bottom = between(bottom + dy, top + MIN_HEIGHT, view.height);
  return clampRect({ x: left, y: top, width: right - left, height: bottom - top }, view);
}

export function readRect(storage: Pick<Storage, "getItem">, key: string): Rect | null {
  try {
    const value = JSON.parse(storage.getItem(key) ?? "null") as Partial<Rect> | null;
    const numbers = [value?.x, value?.y, value?.width, value?.height];
    return numbers.every(Number.isFinite) ? value as Rect : null;
  } catch {
    return null;
  }
}
