import type { LessonBlock } from "../lesson/types";

// Shared types for the animation views on the home page and in lesson animations.

export type AnimationStep = { caption: string };
export type AnimationViewProps = { block: LessonBlock; step: number };
