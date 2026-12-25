import { useEffect, useState } from "react";

/** The position in a list of steps, with automatic playback that stops at the last step. */
export function useSteps(total: number, interval = 1300) {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const last = total - 1;
  if (play && i >= last) setPlay(false);

  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => setI(x => x + 1), interval);
    return () => clearTimeout(timer);
  }, [play, i, interval]);

  return {
    i, play, setPlay, go: setI,
    next: () => setI(x => Math.min(last, x + 1)),
    prev: () => setI(x => Math.max(0, Math.min(last, x) - 1)),
    reset: () => { setPlay(false); setI(0); },
    end: () => { setPlay(false); setI(last); },
  };
}
