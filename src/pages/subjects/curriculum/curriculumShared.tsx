import { type ReactNode } from "react";
import { Search } from "lucide-react";
import "./Curriculum.css";

export function CurriculumPage({ label, title, children, className = "" }: { label: string; title: string; children: ReactNode; className?: string }) {
  return <main className={`curriculum-page page-container ${className}`}>
    <header className="curriculum-page-header"><p className="curriculum-label">{label}</p><h1>{title}</h1></header>
    {children}
  </main>;
}

export function CurriculumStatus({ children, alert = false }: { children: ReactNode; alert?: boolean }) {
  return <p className="curriculum-status" role={alert ? "alert" : "status"}>{children}</p>;
}

export function SearchField({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <label className="curriculum-search">
    <Search size={18} aria-hidden="true" />
    <span className="visually-hidden">{label}</span>
    <input type="search" value={value} placeholder={`${label} …`} onChange={event => onChange(event.target.value)} />
  </label>;
}

export function NoteFormulaToggle({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return <label className="curriculum-toggle-notes">
    <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />
    Vis også formler fra notater for temaer uten læringsnotat (ikke kvalitetssikret)
  </label>;
}
