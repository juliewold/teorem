import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Scales a figure drawn in fixed pixels, so it fills the width it gets and is never cut off. */
export function FitFig({ w, h, maxScale = 1.25, children }: { w: number; h: number; maxScale?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(() => setScale(Math.min(maxScale, Math.max(0.35, box.clientWidth / w))));
    observer.observe(box);
    return () => observer.disconnect();
  }, [w, maxScale]);
  return (
    <div ref={ref} style={{ width: "100%", height: h * scale, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}
