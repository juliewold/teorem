// Læringsmålene for forelesning 1. Målene er Teorems utkast ut fra læringsutbyttet i emnebeskrivelsen (kunnskap og ferdigheter).
// Pensumlisten kommer ved semesterstart og kan endre formuleringene.
import type { Laeringsmal } from "../../../../components/lecture/LectureDefinition/laeringsmal.ts";

const KILDE_LU = "Læringsutbytte, emnebeskrivelse TDT4100 (NTNU)";
const KILDE_REF = "Java-referansen i Teorem: Introduksjon og Variabler og datatyper";

export const LAERINGSMAL_F1: Laeringsmal[] = [
  { kode: "1.1", tekst: "Lese og skrive et enkelt Java-program med klasse og main-metode, og kjøre det med javac og java.", temaer: [1], kilder: [KILDE_LU, KILDE_REF], kunnskap: "maa" },
  { kode: "1.1", tekst: "Kjenne igjen en kompileringsfeil, for eksempel når filnavnet ikke stemmer med klassenavnet.", temaer: [1], kilder: [KILDE_LU], kunnskap: "slaa" },
  { kode: "1.2", tekst: "Kjenne igjen int, double, boolean, char og String, og forklare at Java krever at typen skrives.", temaer: [2], kilder: [KILDE_LU, KILDE_REF], kunnskap: "maa" },
  { kode: "1.3", tekst: "Deklarere og tilordne variabler, og følge hvordan verdien endrer seg gjennom programmet.", temaer: [3], kilder: [KILDE_LU, KILDE_REF], kunnskap: "maa" },
  { kode: "1.4", tekst: "Forutsi resultatet av heltallsdivisjon, rest og sammensatte uttrykk med int, double og String.", temaer: [4], kilder: [KILDE_LU], kunnskap: "maa" },
  { kode: "1.5", tekst: "Konvertere mellom int, double og String med cast, Integer.parseInt og String.valueOf.", temaer: [5], kilder: [KILDE_LU, KILDE_REF], kunnskap: "maa" },
  { kode: "1.6", tekst: "Følge et kort Java-program for hånd med en sporingstabell.", temaer: [6], kilder: [KILDE_LU], kunnskap: "maa" },
];
