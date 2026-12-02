import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import type { SubjectParent } from "../../../services/subjects/subjectParent";

type BackOverride = SubjectParent & { onBack?: () => void };
type Registered = BackOverride & { key: string };

const ValueContext = createContext<Registered | undefined>(undefined);
const UpdateContext = createContext<((next: Registered) => () => void) | undefined>(undefined);

export function SubjectBackProvider({ children }: { children: ReactNode }) {
  const [registered, setRegistered] = useState<Registered>();
  const [register] = useState(() => (next: Registered) => {
    setRegistered(next);
    return () => setRegistered(current => current === next ? undefined : current);
  });
  return <UpdateContext.Provider value={register}>
    <ValueContext.Provider value={registered}>{children}</ValueContext.Provider>
  </UpdateContext.Provider>;
}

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
