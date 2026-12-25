import { searchTree } from "./soketre";

/** The tree on the slides about Inorder-Tree-Walk (lecture 5, slides 46 to 52). Tree-Minimum and Tree-Successor use it too. */
export const WALK_TREE = searchTree([4, 2, 6, 1, 3, 5, 7]);
export const WALK_ROOT = 4;

/** `printed` are the keys that are printed, `path` is the way through the tree, and `result` is the answer. The label is under the tree. */
export type WalkView = { x: number | null; y?: number | null; printed?: readonly number[]; path: readonly number[]; result?: number; label?: string };
