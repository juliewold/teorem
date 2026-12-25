// Forelesning 3: teksten i den gule boksen. Boksen er lys i begge temaer, så variablene har mørke farger der.
import type { CSSProperties, ReactNode } from "react";

const ON_YELLOW = {
  "--surface": "#ffffff", "--fg": "#1c1917", "--muted": "#57534e", "--green": "#15803d", "--green-soft": "#dcfce7",
  "--v-p": "#92400e", "--v-q": "#0e7490", "--v-r": "#15803d", "--v-i": "#1d4ed8", "--v-j": "#c2410c", "--v-k": "#a21caf",
  "--v-L": "#0e7490", "--v-R": "#be123c", "--v-A": "#0f766e", "--v-B": "#4338ca", "--v-n": "#be185d", "--v-key": "#7c3aed",
} as CSSProperties;
export const onYellow = (content: ReactNode) => <span style={ON_YELLOW}>{content}</span>;
