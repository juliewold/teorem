import type { CSSProperties } from "react";
import { onRoleTint, QUIET_CHIP, roleTint } from "../../gradighet/farger";
import type { Activity } from "./eksempler";
import type { ActivityStep } from "./steg";

const ROW = 26, TOP = 18, NAMES = 40;

/** Chosen activities are green, the one we look at is gold, and rejected ones are dashed. The purple line is f[k]. */
export function Timeline({ activities, step, height }: { activities: readonly Activity[]; step: ActivityStep; height: number }) {
  const end = Math.max(...activities.map(([, finish]) => finish)), percent = (time: number) => `${(time / (end + 1)) * 100}%`;
  const { finish, overlap } = step, label: CSSProperties = { position: "absolute", fontWeight: 600 };
  return (
    <div style={{ position: "relative", height, boxSizing: "border-box", border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", overflow: "hidden" }}>
      {activities.map((_, i) => <div key={i} style={{ ...label, left: 6, top: TOP + i * ROW + 5, fontSize: 13 }}>a{i + 1}</div>)}
      <div style={{ position: "absolute", left: NAMES, right: 8, top: TOP, bottom: 20 }}>
        {overlap && <div style={{ position: "absolute", left: percent(overlap[0]), width: percent(overlap[1] - overlap[0]), top: 0, bottom: 0, background: "var(--tl-band)", borderLeft: "2px dotted var(--n7-border)", borderRight: "2px dotted var(--n7-border)" }} />}
        {finish !== undefined && <>
          <div style={{ ...label, left: percent(finish), top: -19, transform: "translateX(-50%)", fontSize: 13, color: "var(--t7-f)", background: "var(--surface)", border: "1.5px solid var(--t7-f)", borderRadius: 6, padding: "0 4px", lineHeight: "16px", whiteSpace: "nowrap" }}>f[k] = {finish}</div>
          <div style={{ position: "absolute", left: percent(finish), top: 0, bottom: 0, borderLeft: "2.5px solid var(--t7-f)" }} />
        </>}
        {activities.map(([from, to], i) => {
          const m = i + 1, current = step.m === m;
          const role = current ? "m" : step.chosen.includes(m) ? (step.final ? "ok" : "A") : undefined;
          const look = role
            ? { background: roleTint(role, 26), border: `2px solid var(--t7-${role})`, color: onRoleTint(role) }
            : { ...QUIET_CHIP, border: `2px ${step.rejected.includes(m) ? "dashed" : "solid"} ${QUIET_CHIP.border}` };
          return (
            <div key={m} style={{ position: "absolute", top: i * ROW + 3, left: percent(from), width: percent(to - from), height: 20, boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap", ...look }}>
              <span style={{ fontSize: 11, lineHeight: 1, fontWeight: 600, paddingLeft: 4 }}>{from}–{to}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: NAMES, right: 8, bottom: 2, height: 16 }}>
        {Array.from({ length: Math.floor(end / 2) + 1 }, (_, k) => 2 * k).map(time => (
          <div key={time} style={{ ...label, left: percent(time), transform: "translateX(-50%)", fontSize: 11, color: "var(--muted)" }}>{time}</div>
        ))}
      </div>
    </div>
  );
}
