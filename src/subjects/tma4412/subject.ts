import type { SubjectModule } from "../types";

// TMA4412 Diskret matematikk. Read by src/subjects/registry.ts. The practice questions are loaded by the practice
// page, not here; the topic groups are the layout of that page.
export const tma4412: SubjectModule = {
  settings: {
    practiceQuestions: true,
    practiceTopicGroups: [
      {
        title: "📘 Mengder og logikk",
        topics: ["Mengder", "Relasjoner", "Funksjoner", "Utsagnslogikk", "Predikatlogikk", "Bevisteknikker"],
      },
      {
        title: "🔁 Rekursjon og induksjon",
        topics: ["Rekursjon", "Induksjon", "Induktivt definerte mengder"],
      },
      {
        title: "🔢 Tallteori",
        topics: [
          "Delbarhet og primtall",
          "GCD og Euklids algoritme",
          "Diofantiske ligninger",
          "Kongruensregning",
          "Modulære inverser",
          "Kinesisk restteorem",
          "Diskrete logaritmer",
          "RSA",
        ],
      },
      { title: "🎲 Kombinatorikk", topics: ["Kombinatorikk"] },
      { title: "📈 Grafteori", topics: ["Grafteori", "Trær"] },
      { title: "🤖 Tilstandsmaskiner og regulære språk", topics: ["Automater", "Regulære uttrykk"] },
    ],
  },
};
