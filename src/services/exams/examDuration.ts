/** 240 is «4 timer», 90 is «1 t 30 min». */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  if (rest === 0) return `${hours} ${hours === 1 ? "time" : "timer"}`;
  return `${hours} t ${rest} min`;
}
