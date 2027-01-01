import {
  AbyssalBlue,
  Cream,
  DarkPine,
  GreenTea,
  Pomegranate,
  SeaGlassTeal,
  Shadow,
  Terrestrial,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { WEAVE_PATTERN_TWILL_2_2 } from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

export const SpringTattersall: Plaid = {
  id: "spring-green-duo-tattersall",
  name: "Spring Green Tattersall",
  warp: [
    { size: 4, color: DarkPine },
    { size: 26, color: GreenTea },
    { size: 4, color: Terrestrial },
    { size: 26, color: GreenTea },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.White, FabricColor.Green],
  unlockLevel: 2,
  scale: 12,
  tags: {
    [FabricTagStylesExpanded.Spring]: 80,
    [FabricTagVanilla.Professional]: 10,
  },
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Cotton,
};

export const HollyTattersall: Plaid = {
  id: "holly-red-green-tattersall",
  name: "Holly Tattersall",
  warp: [
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
    { size: 4, color: Pomegranate },
    { size: 26, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.White],
  unlockLevel: 4,
  scale: 12,
  tags: {
    [FabricTagStylesExpanded.Winter]: 25,
  },
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

export const MonochromeWindowpanePlaid: Plaid = {
  id: "monochrome-windowpane",
  name: "Monochrome Windowpane Plaid",
  colors: [FabricColor.Black],
  unlockLevel: 16,
  scale: 18,
  tags: {
    [FabricTagVanilla.Formal]: 50,
    [FabricTagVanilla.Professional]: 50,
  },
  warp: [
    { size: 2, color: Cream },
    { size: 64, color: Shadow },
  ],
  weftSameAsWarp: true,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Cotton,
};

export const SeaBreezeWindowpane: Plaid = {
  id: "sea-breeze-windowpane",
  name: "Sea Breeze Windowpane",
  colors: [FabricColor.Blue],
  unlockLevel: 8,
  scale: 18,
  tags: {},
  warp: [
    { size: 2, color: SeaGlassTeal },
    { size: 64, color: AbyssalBlue },
  ],
  weftSameAsWarp: true,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Linen,
};
