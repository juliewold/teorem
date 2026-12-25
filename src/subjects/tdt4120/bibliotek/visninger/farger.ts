// Blander en farge med hvitt. a er andelen av fargen (0 til 1).
export function mixWhite(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) * a + 255 * (1 - a));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}
