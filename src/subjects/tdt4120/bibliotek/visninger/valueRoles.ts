// Fargene følger forelesningens variabelfarger. --blue, --orange, --purple og --green er justert for mørk modus.
export const VALUE_ROLES = {
  key: { fg: "var(--purple)", bg: "var(--purple-soft)", bd: "var(--purple)" },   // key
  i: { fg: "var(--blue)", bg: "var(--blue-soft)", bd: "var(--blue)" },           // i (indeks)
  j: { fg: "var(--orange)", bg: "var(--orange-soft)", bd: "var(--orange)" },     // j (indeks), og elementet som sammenlignes
  sorted: { fg: "var(--green)", bg: "var(--green-soft)", bd: "var(--green)" },  // ferdigsortert del
  neutral: { fg: "var(--fg)", bg: "var(--surface)", bd: "var(--fg)" },           // element som ikke er relevant nå
  muted: { fg: "var(--muted)", bg: "transparent", bd: "var(--line)" }            // ikke-markert, eller en tom plass
};
export type ValueRole = keyof typeof VALUE_ROLES;
