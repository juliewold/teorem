import type { PracticeAids as PracticeAidsSettings } from "../../../subjects/types";
import "./PracticeAids.css";

/**
 * The reference material for a subject, shown while the reader practises. In the session it is a closed disclosure,
 * so the question stays at the top of the screen.
 */
export function PracticeAids({ aids, compact = false }: { aids: PracticeAidsSettings; compact?: boolean }) {
  const lenker = (
    <ul className="practice-aids-links">
      {aids.links.map(lenke => (
        <li key={lenke.href}>
          <a href={lenke.href} target="_blank" rel="noopener noreferrer">{lenke.title}</a>
          <span>{lenke.description}</span>
        </li>
      ))}
    </ul>
  );

  if (compact) {
    return (
      <details className="practice-aids practice-aids-compact">
        <summary>{aids.heading}</summary>
        <p>{aids.intro}</p>
        {lenker}
      </details>
    );
  }

  return (
    <section className="practice-aids" aria-labelledby="practice-aids-heading">
      <h2 id="practice-aids-heading">{aids.heading}</h2>
      <p>{aids.intro}</p>
      {lenker}
    </section>
  );
}
