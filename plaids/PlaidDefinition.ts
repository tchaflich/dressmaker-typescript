import { PaletteColor } from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import { FabricTag } from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { ImageProcessInstruction } from "../common/utilityFunctions/imageProcessing.ts";
import { WeavePattern } from "../common/utilityFunctions/weavePattern.ts";

export type PlaidStripe = {
  size: number;
  color: PaletteColor;
};

export type Plaid = {
  /**
   * Unique ID
   * Even if name changes, this must stay the same
   * @example little-teapot
   */
  id: string;

  /**
   * Name of the plaid
   * @example Little Teapot Plaid
   */
  name: string;

  /**
   * @min 0
   * @max 50
   */
  unlockLevel: number;

  /**
   * Approximate number of times this pattern repeats on a fabric roll
   * Smaller number = bigger pattern
   */
  scale: number;

  /**
   * "main" colors - don't include tiny stripes
   * at least 1 is required for the fabric to work on the sewing table
   * I'm capping you at 3 since that tracks with vanilla
   */
  colors: [FabricColor, FabricColor?, FabricColor?];

  /**
   * These tags will overwrite whatever fabric defaults
   */
  tags?: Partial<Record<FabricTag, number>>;

  /**
   * Warp threads go left-right (emporium view rather than loom view)
   * @see weft
   * @see weftSameAsWarp
   */
  warp: Array<PlaidStripe>;

  /**
   * The weave pattern used to generate the pixel grid
   * @default WEAVE_PATTERN_PLAIN
   */
  weavePattern?: WeavePattern;

  /**
   * The fabric type
   * typically cotton or wool
   */
  fabricType: FabricTypeVanilla;

  /**
   * Any post-generation processing steps
   */
  imageProcessing?: ImageProcessInstruction[];
} & (
  | {
      /**
       * Weft goes up-and-down on the roll
       */
      weft: Array<PlaidStripe>;
      weftSameAsWarp?: false;
    }
  | {
      weft?: undefined;

      /**
       * weft same as warp
       */
      weftSameAsWarp: true;
    }
);

/**
 * Used for filtering mass imports
 * @param maybe might be a plaid. might not. we shall see
 */
export const isPlaid = (maybe: object): maybe is Plaid => {
  return Boolean(
    "warp" in maybe &&
    maybe.warp &&
    ("weft" in maybe || "weftSameAsWarp" in maybe),
  );
};
