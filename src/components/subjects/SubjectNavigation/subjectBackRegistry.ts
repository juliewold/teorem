import { createContext, useContext, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import type { SubjectParent } from "../../../services/subjects/subjectParent";

type BackOverride = SubjectParent & { onBack?: () => void };
export type Registered = BackOverride & { key: string };

export const ValueContext = createContext<Registered | undefined>(undefined);
export const UpdateContext = createContext<((next: Registered) => () => void) | undefined>(undefined);

export function useSubjectBackOverride(to?: string, label?: string, onBack?: () => void) {
  const register = useContext(UpdateContext);
  const { key } = useLocation();
  useLayoutEffect(() => {
    if (to && label) return register?.({ key, to, label, onBack });
  }, [register, key, to, label, onBack]);
}

export function useRegisteredSubjectBack() {
  const registered = useContext(ValueContext);
  const { key } = useLocation();
  return registered?.key === key ? registered : undefined;
}
