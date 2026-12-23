import "./SubjectResourceCard.css";
import { ContentLink } from "../../auth/ContentAccess/ContentAccess";
import { ChevronRight, Lock } from "lucide-react";

export type ResourceArtId = "flashcards" | "exam_bank" | "algorithm_bank" | "summary" | "practice" | "exams" | "pdfs" | "notes" | "videos" | "study";

const SERIF = "Georgia, 'Times New Roman', serif";
const MONO = "ui-monospace, Menlo, monospace";

/**
 * Small previews of what the resource contains: a flashcard with a formula, an exam sheet with tasks,
 * a weighted graph, a multiple-choice question. The colour comes from the card's --tone, and the
 * fills from --art-fill, so the drawings follow the palette and light or dark mode.
 */
function ResourceArt({ id }: { id: ResourceArtId }) {
  const common = {
    viewBox: "0 0 160 84",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
  switch (id) {
    case "flashcards":
      return <svg {...common}>
        <rect x="50" y="8" width="72" height="58" rx="7" transform="rotate(9 86 37)" opacity=".35" />
        <rect x="34" y="14" width="86" height="64" rx="7" className="art-fill" />
        <text x="77" y="27" textAnchor="middle" fontSize="6.5" fontFamily={MONO} fill="currentColor" stroke="none" opacity=".7">SPØRSMÅL</text>
        <text x="77" y="50" textAnchor="middle" fontSize="15" fontFamily={SERIF} fontStyle="italic" fill="currentColor" stroke="none">Θ(n log n)</text>
        <path d="M46 60h62" opacity=".35" />
        <path d="M46 67h30" opacity=".25" />
      </svg>;
    case "exam_bank":
      return <svg {...common}>
        <rect x="44" y="4" width="72" height="76" rx="4" className="art-fill" />
        <text x="52" y="16" fontSize="7" fontFamily={MONO} fill="currentColor" stroke="none">Oppgave 1</text>
        <path d="M52 21h56" opacity=".35" />
        <rect x="52" y="27" width="7" height="7" rx="1.5" />
        <path d="M53.5 30.5l1.8 1.8 3-3.6" />
        <path d="M64 31h38" opacity=".55" />
        <rect x="52" y="40" width="7" height="7" rx="1.5" />
        <path d="M53.5 43.5l1.8 1.8 3-3.6" />
        <path d="M64 44h30" opacity=".55" />
        <rect x="52" y="53" width="7" height="7" rx="1.5" opacity=".6" />
        <path d="M64 56h36" opacity=".55" />
        <path d="M52 68h56" opacity=".3" />
        <path d="M52 73h34" opacity=".3" />
      </svg>;
    case "algorithm_bank":
      return <svg {...common}>
        <path d="M26 26L80 14L132 36L98 68L40 66Z" opacity=".3" />
        <path d="M26 26L80 14M80 14L132 36M132 36L98 68M98 68L40 66M40 66L26 26M80 14L98 68" opacity=".55" />
        <text x="52" y="16" textAnchor="middle" fontSize="6" fontFamily={MONO} fill="currentColor" stroke="none">4</text>
        <text x="122" y="54" textAnchor="middle" fontSize="6" fontFamily={MONO} fill="currentColor" stroke="none">2</text>
        <text x="88" y="45" textAnchor="middle" fontSize="6" fontFamily={MONO} fill="currentColor" stroke="none">5</text>
        <circle cx="26" cy="26" r="9" className="art-fill" />
        <circle cx="80" cy="14" r="9" className="art-fill" />
        <circle cx="132" cy="36" r="9" className="art-fill" />
        <circle cx="98" cy="68" r="9" className="art-fill" />
        <circle cx="40" cy="66" r="9" className="art-fill" />
        <text x="26" y="29.5" textAnchor="middle" fontSize="9" fontFamily={SERIF} fill="currentColor" stroke="none">A</text>
        <text x="80" y="17.5" textAnchor="middle" fontSize="9" fontFamily={SERIF} fill="currentColor" stroke="none">B</text>
        <text x="132" y="39.5" textAnchor="middle" fontSize="9" fontFamily={SERIF} fill="currentColor" stroke="none">C</text>
        <text x="98" y="71.5" textAnchor="middle" fontSize="9" fontFamily={SERIF} fill="currentColor" stroke="none">D</text>
        <text x="40" y="69.5" textAnchor="middle" fontSize="9" fontFamily={SERIF} fill="currentColor" stroke="none">E</text>
      </svg>;
    case "summary":
      return <svg {...common}>
        {[12, 33, 54].map((y, index) => <g key={y}>
          <rect x="22" y={y} width="116" height="17" rx="4" className="art-fill" />
          <rect x="22" y={y} width="5" height="17" rx="2.5" fill="currentColor" stroke="none" />
          <path d={`M36 ${y + 8.5}l2.4 2.4 4.6-5`} opacity={index === 2 ? 0.4 : 1} />
          <path d={`M50 ${y + 8.5}h${index === 1 ? 64 : 80}`} opacity=".5" />
        </g>)}
      </svg>;
    case "practice":
      return <svg {...common}>
        <rect x="22" y="6" width="116" height="14" rx="4" className="art-fill" />
        <path d="M30 13h58" opacity=".5" />
        <circle cx="32" cy="32" r="5" className="art-fill" />
        <circle cx="32" cy="32" r="2" fill="currentColor" stroke="none" />
        <path d="M44 32h70" opacity=".6" />
        <path d="M120 32l3 3 5-6" strokeWidth="1.8" />
        <circle cx="32" cy="47" r="5" className="art-fill" />
        <path d="M44 47h64" opacity=".5" />
        <circle cx="32" cy="62" r="5" className="art-fill" />
        <path d="M44 62h56" opacity=".5" />
        <rect x="108" y="70" width="30" height="10" rx="2.5" opacity=".7" />
        <text x="123" y="77.5" textAnchor="middle" fontSize="6.5" fontFamily={MONO} fill="currentColor" stroke="none">= 42</text>
      </svg>;
    case "exams":
      return <svg {...common}>
        <rect x="26" y="6" width="66" height="72" rx="4" className="art-fill" />
        <text x="36" y="19" fontSize="7" fontFamily={MONO} fill="currentColor" stroke="none">Eksamen</text>
        <path d="M36 25h44" opacity=".35" />
        <path d="M36 36h46M36 45h46M36 54h30" opacity=".5" />
        <path d="M36 66h20" opacity=".3" />
        <circle cx="114" cy="54" r="18" className="art-fill" />
        <text x="114" y="61" textAnchor="middle" fontSize="20" fontFamily={SERIF} fontStyle="italic" fill="currentColor" stroke="none">A</text>
      </svg>;
    case "pdfs":
      return <svg {...common}>
        <rect x="22" y="18" width="66" height="50" rx="4" opacity=".3" />
        <rect x="44" y="8" width="94" height="68" rx="4" className="art-fill" />
        <path d="M56 22h48" opacity=".55" />
        <rect x="56" y="46" width="10" height="22" rx="1.5" fill="currentColor" stroke="none" opacity=".35" />
        <rect x="71" y="36" width="10" height="32" rx="1.5" fill="currentColor" stroke="none" opacity=".5" />
        <rect x="86" y="42" width="10" height="26" rx="1.5" fill="currentColor" stroke="none" opacity=".35" />
        <rect x="101" y="30" width="10" height="38" rx="1.5" fill="currentColor" stroke="none" opacity=".7" />
        <path d="M120 30v40" opacity=".2" />
      </svg>;
    case "notes":
      return <svg {...common}>
        <rect x="36" y="4" width="88" height="76" rx="4" className="art-fill" />
        <path d="M80 17L60 36M80 17L100 36M60 36L52 56M60 36L68 56M100 36L92 56M100 36L108 56" opacity=".6" />
        <circle cx="80" cy="17" r="5" className="art-fill" />
        <circle cx="60" cy="36" r="5" className="art-fill" />
        <circle cx="100" cy="36" r="5" className="art-fill" />
        <circle cx="52" cy="57" r="4" className="art-fill" />
        <circle cx="68" cy="57" r="4" className="art-fill" />
        <circle cx="92" cy="57" r="4" className="art-fill" />
        <circle cx="108" cy="57" r="4" className="art-fill" />
        <path d="M50 70h60" opacity=".35" />
        <path d="M50 76h40" opacity=".25" />
      </svg>;
    case "videos":
      return <svg {...common}>
        <rect x="16" y="8" width="128" height="62" rx="7" className="art-fill" />
        <circle cx="80" cy="37" r="15" fill="currentColor" stroke="none" opacity=".9" />
        <path d="M76 29.5v15l12-7.5z" className="art-fill" stroke="none" />
        <path d="M22 78h116" opacity=".3" />
        <path d="M22 78h48" strokeWidth="3" />
        <text x="138" y="82" textAnchor="end" fontSize="6" fontFamily={MONO} fill="currentColor" stroke="none" opacity=".7">12:40</text>
      </svg>;
    case "study":
      return <svg {...common}>
        <rect x="18" y="58" width="124" height="16" rx="2.5" className="art-fill" />
        <rect x="26" y="58" width="4" height="16" fill="currentColor" stroke="none" opacity=".5" />
        <rect x="30" y="40" width="100" height="16" rx="2.5" className="art-fill" />
        <rect x="38" y="40" width="4" height="16" fill="currentColor" stroke="none" opacity=".5" />
        <rect x="24" y="22" width="112" height="16" rx="2.5" className="art-fill" />
        <rect x="32" y="22" width="4" height="16" fill="currentColor" stroke="none" opacity=".5" />
        <path d="M64 30h44" opacity=".4" />
      </svg>;
  }
}

export function SubjectResourceCard({ id, title, link, locked = false, tone }: {
  id: ResourceArtId;
  title: string;
  link: string;
  locked?: boolean;
  /** A colour from the palette, such as var(--purple). Each card gets its own so the grid is easy to scan. */
  tone?: string;
}) {
  const content = <>
    <span className="resource-card-art" style={tone ? { color: tone } : undefined}><ResourceArt id={id} /></span>
    <span className="resource-card-title">{title}</span>
  </>;
  return locked
    ? <div className="ui-card resource-card is-locked">{content}</div>
    : <ContentLink to={link} className="ui-card resource-card">{content}</ContentLink>;
}

/** A compact row for resources under development, shown in the collapsible list. */
export function SubjectResourceListItem({ title, link, locked = false, tone }: {
  title: string;
  link: string;
  locked?: boolean;
  tone?: string;
}) {
  const content = <>
    <span className="resource-list-dot" style={tone ? { background: tone } : undefined} aria-hidden="true" />
    <span className="resource-list-title">{title}</span>
    {locked ? <Lock className="resource-list-lock" size={13} aria-label="Under utvikling" />
      : <ChevronRight className="resource-list-chevron" size={15} aria-hidden="true" />}
  </>;
  return locked
    ? <li><div className="resource-list-item is-locked">{content}</div></li>
    : <li><ContentLink to={link} className="resource-list-item">{content}</ContentLink></li>;
}
