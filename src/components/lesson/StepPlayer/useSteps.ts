import { useEffect, useState } from "react";

/** The position in a list of steps, with automatic playback that stops at the last step. */
export function useSteps(total: number) {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  const [speed, setSpeed] = useState(1300);
  const last = total - 1;
  if (play && i >= last) setPlay(false);

  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => setI(x => x + 1), speed);
    return () => clearTimeout(timer);
  }, [play, i, speed]);

  return {
    i, total, play, setPlay, speed, setSpeed, go: setI,
    next: () => setI(x => Math.min(last, x + 1)),
    prev: () => setI(x => Math.max(0, Math.min(last, x) - 1)),
    reset: () => { setPlay(false); setI(0); },
    end: () => { setPlay(false); setI(last); },
  };
}
