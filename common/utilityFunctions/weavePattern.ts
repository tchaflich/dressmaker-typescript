/**
 * Textile history is tech history!
 *
 * The idea behind this module is the Jacquard Loom,
 * or punch-card programming
 *
 * 0 indicates a weft thread, 1 a warp thread.
 * | indicates a weft thread, - a warp thread. (the loom is sideways.)
 *
 * The pattern is repeated ad infinitum.
 *
 * Note: In order for repeats to work properly, this 2d array must be strictly rectangular.
 */
export type WeavePattern = Array<Array<0 | 1>>;

export type WeaveCoordinate = {
  x: number; // which weft thread width-wise
  y: number; // which warp thread height-wise
};

// 1x1 tabby
// super basic over-under-over-under
// - | - | - |
// | - | - | -
// - | - | - |
// | - | - | -
export const WEAVE_PATTERN_PLAIN: WeavePattern = [
  [1, 0],
  [0, 1],
];

// 2x1 twill "weft-faced"
// thin stripes may look different on warp vs weft axes
// thick stripes this is much less apparent but still present
// - | | - | | - | |
// | | - | | - | | -
// | - | | - | | - |
// - | | - | | - | |
// | | - | | - | | -
// | - | | - | | - |
export const WEAVE_PATTERN_TWILL_2_1: WeavePattern = [
  [1, 0, 0],
  [0, 0, 1],
  [0, 1, 0],
];

// 2x2 twill "balanced"
// - - | | - - | |
// - | | - - | | -
// | | - - | | - -
// | - - | | - - |
// - - | | - - | |
// - | | - - | | -
// | | - - | | - -
// | - - | | - - |
export const WEAVE_PATTERN_TWILL_2_2: WeavePattern = [
  [1, 1, 0, 0],
  [1, 0, 0, 1],
  [0, 0, 1, 1],
  [0, 1, 1, 0],
];

export const isWarp = (
  { x, y }: WeaveCoordinate,
  pattern: WeavePattern,
): boolean => {
  const patternSlice = pattern[y % pattern.length];
  return Boolean(patternSlice[x % patternSlice.length]);
};
