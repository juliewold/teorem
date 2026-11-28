// Leaf-modul uten importer. Gjør at delte komponenter kan lese eksamenskort og forelesninger
// uten å importere registry.ts direkte (det ga en importsyklus over alle forelesningene).
// registry.ts registrerer leverandøren når den evalueres.
type RegistryProvider = { getExamCards: () => unknown[]; getLectures: () => Record<string, unknown> };
let provider: RegistryProvider = { getExamCards: () => [], getLectures: () => ({}) };

export function setRegistryProvider(p: RegistryProvider) {
  provider = p;
}
export function getExamCards(): unknown[] {
  return provider.getExamCards();
}
export function getLectures(): Record<string, unknown> {
  return provider.getLectures();
}
