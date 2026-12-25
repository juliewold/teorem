import type { ReactNode } from "react";
import { Tabell } from "../shared/innhold";
import { KodeMedUtskrift } from "../shared/kode";
import { FL_BASE } from "../routes";
import { LECTURES } from "../lectureList.ts";
import { outlineTopics } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";
import { FILER, PROGRAM, SVAR } from "./eksempler";

// Byggeklossene i pensumoppsummeringen. Selve kodevinduet, tabellene og figurene er de samme som i forelesningene.

/** Et tema med nummeret leseren ser, for eksempel «6.11». Id-en i adressen kan være en annen. */
function tema(nr: string): { href: string; title: string } {
  const [forelesning, nummer] = nr.split(".");
  const topics = LECTURES.find(lecture => lecture.key === `f${forelesning}`)?.topics ?? [];
  const funnet = outlineTopics(topics).find(t => t.label === nummer);
  if (!funnet) throw new Error(`Fant ikke tema ${nr}`);
  return { href: `${FL_BASE}/f${forelesning}/${funnet.id}`, title: funnet.title };
}

/** Lenke midt i en tekst eller tabell: bare nummeret. */
export function Tema({ nr }: { nr: string }) {
  const { href, title } = tema(nr);
  return <a href={href} title={title} aria-label={`Tema ${nr}: ${title}`}>{nr}</a>;
}

/** Lenkene til temaene som forklarer mer, nederst i en del. */
export function LesMer({ temaer }: { temaer: string[] }) {
  return (
    <nav className="itgk-lesmer" aria-label="Les mer">
      <span>Les mer:</span>
      {temaer.map(nr => {
        const { href, title } = tema(nr);
        return <a key={nr} href={href}>{nr} {title}</a>;
      })}
    </nav>
  );
}

/** Et program fra eksempler.ts, med utskrift. */
export function Eksempel({ navn }: { navn: keyof typeof PROGRAM }) {
  return <KodeMedUtskrift kode={PROGRAM[navn]} svar={(SVAR as Record<string, string[]>)[navn]} filer={(FILER as Record<string, Record<string, string>>)[navn]} />;
}

/** To programmer ved siden av hverandre når det er plass. */
export function Par({ children }: { children: ReactNode }) {
  return <div className="itgk-par">{children}</div>;
}

export function Eks({ navn, tittel }: { navn: keyof typeof PROGRAM; tittel: ReactNode }) {
  return <div><p className="itgk-par-tittel">{tittel}</p><Eksempel navn={navn} /></div>;
}

export function Uttrykk({ rader, tittel = "Regel" }: { rader: ReactNode[][]; tittel?: string }) {
  return <Tabell kolonner={["Uttrykk", "Svar", tittel]} rader={rader} />;
}
