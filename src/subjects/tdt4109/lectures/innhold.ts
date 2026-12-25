import type { ComponentType, JSX } from "react";

// Innholdet i hver ferdige forelesning. Temaene vises i denne rekkefølgen.
export type Tema = { id: number; label: string; title: string; C: () => JSX.Element };
export type LectureContent = { themes: Tema[]; Oversikt: ComponentType };

export const CONTENT: Record<string, LectureContent> = {
};
