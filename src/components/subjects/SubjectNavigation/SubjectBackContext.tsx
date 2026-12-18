import { useState, type ReactNode } from "react";
import { UpdateContext, ValueContext, type Registered } from "./subjectBackRegistry";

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
