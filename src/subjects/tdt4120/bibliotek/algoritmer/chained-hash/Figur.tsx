import { Fragment } from "react";
import { Arrows, Box, Frame, IndexBox, Tag } from "../../datastrukturer/Deler";
import { BOX } from "../../datastrukturer/mal";
import type { HashStep } from "./steg";

const TOP = 24, ROW = 60;
const bucketY = (bucket: number) => TOP + bucket * ROW, nodeX = (k: number) => 66 + k * 60;

/** The buckets, each with its chain to the right. */
export function HashFigure({ step: { chains, bucket, x }, width, height }: { step: HashStep; width: number; height: number }) {
  return (
    <>
      {chains.map((chain, b) => {
        const y = bucketY(b), here = b === bucket;
        return (
          <Fragment key={b}>
            <IndexBox x={0} y={y} index={b} />
            {here && <Frame x={0} y={y} role="pointer" />}
            {chain.map((cell, k) => <Box key={k} x={nodeX(k)} y={y} {...cell} />)}
            {here && x !== undefined && <Frame x={nodeX(x)} y={y} role="key" />}
            {here && x !== undefined && <Tag x={nodeX(x) + 14} y={y - 16} role="key">x</Tag>}
          </Fragment>
        );
      })}
      <Arrows width={width} height={height} id="ha-arr" paths={chains.flatMap((chain, b) => {
        const y = bucketY(b) + 20;
        return chain.map((_, k) => ({ d: `M ${k ? nodeX(k - 1) + BOX + 1 : 44} ${y} L ${nodeX(k) - 3} ${y}` }));
      })} />
    </>
  );
}
