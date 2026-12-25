// Blander en farge med hvitt. a er andelen av fargen (0 til 1).
export function mixWhite(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) * a + 255 * (1 - a));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}

/** The colours of a chip. The background is opaque, so that it does not get dark in the dark theme. */
export type ChipLook = { color: string; border: string; background: string };
export const chipLook = (hex: string): ChipLook => ({ color: hex, border: hex, background: mixWhite(hex, 0.14) });
/** A chip without a role of its own. */
export const NEUTRAL_CHIP: ChipLook = { color: "#1c1917", border: "#78716c", background: "#ffffff" };
