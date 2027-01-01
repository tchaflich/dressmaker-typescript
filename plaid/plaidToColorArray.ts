//

import { ColorArray } from "../common/utilityFunctions/colorArrayToBuffer.ts";
import {
  isWarp,
  WEAVE_PATTERN_PLAIN,
} from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

/**
 *
 * Converts a striped plaid definition to an 2d array representing an image
 *
 * @todo: smooth out edges if the plaid pattern and the weave pattern aren't evenly divisible
 *
 * @param plaid The parts of a plaid needed to make a color array
 */
export const plaidToColorArray = (
  plaid: Pick<Plaid, "warp" | "weft" | "weftSameAsWarp" | "weavePattern">,
): ColorArray => {
  const warpThreads = plaid.warp.reduce((acc, curr) => {
    return acc.concat(new Array(curr.size).fill(curr.color.code));
  }, []);
  const weftThreads = plaid.weftSameAsWarp
    ? warpThreads
    : plaid.weft.reduce((acc, curr) => {
        return acc.concat(new Array(curr.size).fill(curr.color.code));
      }, []);

  const height = warpThreads.length;
  const width = weftThreads.length;

  const colorArray = new Array(width).fill(null).map(() => {
    return new Array(height).fill("#00000000");
  });

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      colorArray[y][x] = isWarp(
        { x, y },
        plaid.weavePattern ?? WEAVE_PATTERN_PLAIN,
      )
        ? warpThreads[y]
        : weftThreads[x];
    }
  }

  return colorArray;
};
