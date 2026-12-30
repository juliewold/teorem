import type { PracticeQuestion } from "../../../services/practice/practiceQuestionTypes";

// Forelesning 1: program, verdier og sporing. Oppgavene følger temaene 1.1 til 1.4.
// Alle svar er kontrollert mot Python i testene (tests/tdt4109-practice.test.mjs), og flervalgsoppgavene er kontrollert
// ved å kjøre koden.

export const f01Questions: PracticeQuestion[] = [
  {
    id: "f1-linje-for-linje",
    subjectId: "tdt4109",
    topic: "1.1 Kjør et program linje for linje",
    type: "multiple-choice",
    difficulty: "easy",
    code: "a = 2\na = a * 3\na = a + 1\nprint(a)",
    question: "Hva skrives ut?",
    options: ["5", "6", "7", "9"],
    correctAnswer: "7",
    explanation: "Linjene kjøres i rekkefølge. Etter den andre linjen er a lik 6, og den tredje legger til 1, så a blir 7. Print skriver ut verdien som står i a nå.",
    hint: ["Følg a linje for linje og skriv ned verdien etter hver linje."],
  },
  {
    id: "f1-bytt-verdier",
    subjectId: "tdt4109",
    topic: "1.2 Variabler og minnet",
    type: "fill-in",
    difficulty: "medium",
    question: "Fyll inn linjen slik at a og b bytter verdi. Programmet skal skrive ut 5 2.",
    template: "a = 2\nb = 5\n{{bytt}}\nprint(a, b)",
    blanks: [
      { key: "bytt", options: ["a, b = b, a", "a = b; b = a", "a = a + b", "a, b = 0, 0"], correctAnswer: "a, b = b, a" },
    ],
    output: "5 2",
    explanation: "Når høyre side står på én linje, regnes både b og a ut før noen av variablene endres. Derfor blir a lik 5 og b lik 2. Med a = b og så b = a blir a først lik 5, og da får b også verdien 5. Begge blir 5.",
    hint: ["Tenk på hva som skjer med a når du setter b = a, og den første linjen allerede har endret a."],
  },
  {
    id: "f1-tallbehandling",
    subjectId: "tdt4109",
    topic: "1.2 Variabler og minnet",
    type: "number-answer",
    difficulty: "easy",
    code: "x = 4\ny = x * 3\nx = y - 5",
    question: "Hva er verdien av x etter at koden er kjørt?",
    correctAnswer: 7,
    explanation: "y blir 12, fordi x var 4 da y ble satt. Den siste linjen gir x = 12 - 5 = 7. Den nye x-en endrer ikke y, og y er fortsatt 12.",
    hint: ["Husk at y ble satt før x fikk ny verdi, så y er ikke endret av den siste linjen."],
  },
  {
    id: "f1-totalpris-endring",
    subjectId: "tdt4109",
    topic: "1.3 Følg koden for hånd",
    type: "fill-in",
    difficulty: "medium",
    question: "Fyll inn linjen slik at programmet skriver ut 160.",
    template: "pris = 50\nantall = 3\ntotal = pris * antall\n{{endring}}\nprint(total)",
    blanks: [
      { key: "endring", options: ["total = total + 10", "total = pris + 10", "pris = pris + 10", "antall = 4"], correctAnswer: "total = total + 10" },
    ],
    output: "160",
    explanation: "total er regnet ut før endringen, og er 150 da. Å endre pris eller antall etterpå endrer ikke total. Bare en linje som legger til 10 på total, gir 160.",
    hint: ["total er regnet ut én gang, på linjen over. Hva må skje med den verdien?"],
  },
  {
    id: "f1-desimaltall",
    subjectId: "tdt4109",
    topic: "1.4 Datamaskinen og tallene",
    type: "multiple-choice",
    difficulty: "medium",
    code: "print(0.1 + 0.2)",
    question: "Hvorfor skrives ikke 0.3 ut?",
    options: [
      "Python regner feil på enkle tall",
      "Desimaltall lagres med begrenset presisjon, så 0.1 og 0.2 er litt unøyaktige",
      "Summen av to desimaltall blir alltid et heltall",
      "Python runder av først når tallet skrives ut",
    ],
    correctAnswer: "Desimaltall lagres med begrenset presisjon, så 0.1 og 0.2 er litt unøyaktige",
    explanation: "Datamaskinen lagrer desimaltall i totallsystemet. Verken 0.1 eller 0.2 kan skrives helt nøyaktig der, så summen blir litt over 0.3. Python runder ikke av når tallet skrives ut, så du ser den verdien som ble lagret.",
    hint: ["Hva vet du om hvordan datamaskinen lagrer tall som 0.1?"],
  },
];
