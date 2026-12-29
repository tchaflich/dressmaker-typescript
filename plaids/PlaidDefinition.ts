import { PaletteColor } from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import { FabricTag } from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { WeavePattern } from "../common/utilityFunctions/weavePattern.ts";

export type PlaidStripe = {
  size: number;
  color: PaletteColor;
};

type PostProcessing = unknown; // temporary until image making returns

export type Plaid = {
  // todo: add unique ID?
  name: string;
  unlockLevel: number; // [0-50]
  scale: number; // small number = bigger scale
  colors: FabricColor[]; // "main" colors - don't include tiny stripes, aim for 1, max 3
  tags?: Partial<Record<FabricTag, number>>;
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weavePattern?: WeavePattern;
  fabricType: FabricTypeVanilla;
  postProcessing?: Partial<PostProcessing>;
} & (
  | {
      weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
      weftSameAsWarp?: false;
    }
  | {
      weft?: undefined;
      weftSameAsWarp: true;
    }
);

export const isPlaid = (maybe: object): maybe is Plaid => {
  return Boolean(
    "warp" in maybe &&
    maybe.warp &&
    ("weft" in maybe || "weftSameAsWarp" in maybe),
  );
};
