import { useEffect, useState } from "react";

const STORAGE_KEY = "teorem:lecture-sidebar-open";
const DESKTOP_QUERY = "(min-width: 900px)";

// Whether the sidebar is open. A saved choice wins. Without one, the sidebar is open on wide screens and closed on phones.
// Storage can be unavailable (private mode), so reading and writing are guarded.
export function useLectureSidebarOpen(): [boolean, () => void] {
  const [open, setOpen] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "1" || saved === "0") return saved === "1";
    } catch {
      // Ignore: the default below applies.
    }
    return window.matchMedia?.(DESKTOP_QUERY).matches ?? true;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, open ? "1" : "0");
    } catch {
      // Ignore: the choice then lasts for this page view only.
    }
  }, [open]);

  return [open, () => setOpen(value => !value)];
}
