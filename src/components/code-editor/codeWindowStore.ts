// Om editorvinduet er åpnet eller minimert. Ligger utenfor komponentene, så vinduet kan åpnes fra sidepanelet
// og blir stående mens brukeren bytter tema og forelesning.
import { useSyncExternalStore } from "react";

export type CodeWindowState = { open: boolean; minimized: boolean };

let state: CodeWindowState = { open: false, minimized: false };
const listeners = new Set<() => void>();

function set(next: CodeWindowState) {
  if (next.open === state.open && next.minimized === state.minimized) return;
  state = next;
  listeners.forEach(listener => listener());
}

export const openCodeWindow = () => set({ open: true, minimized: false });
export const closeCodeWindow = () => set({ open: false, minimized: false });
export const minimizeCodeWindow = () => set({ ...state, minimized: true });

export function useCodeWindow(): CodeWindowState {
  return useSyncExternalStore(
    listener => { listeners.add(listener); return () => listeners.delete(listener); },
    () => state,
    () => state,
  );
}
