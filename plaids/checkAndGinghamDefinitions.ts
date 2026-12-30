import {
  AbyssalBlue,
  Cappuccino,
  Cream,
  DustyViolet,
  Oatmeal,
  PaletteColor,
  Pomegranate,
  Pumpkin,
  RainyDay,
  Raisin,
  RootBeer,
  Sappanwood,
  Shadow,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { ImageProcessType } from "../common/utilityFunctions/imageProcessing.ts";
import { WEAVE_PATTERN_PLAIN } from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

const VANILLA_GINGHAM_SCALE = 30;

const ginghamRecipe = (
  colorA: PaletteColor,
  colorB: PaletteColor,
): Pick<
  Plaid,
  | "colors"
  | "warp"
  | "scale"
  | "fabricType"
  | "imageProcessing"
  | "weavePattern"
> & { weft?: undefined; weftSameAsWarp: true } => {
  return {
    colors:
      colorA.colorCategory === colorB.colorCategory
        ? [colorA.colorCategory]
        : [colorA.colorCategory, colorB.colorCategory],
    warp: [
      { size: 24, color: colorA },
      { size: 24, color: colorB },
    ],
    weavePattern: WEAVE_PATTERN_PLAIN,
    weftSameAsWarp: true,
    scale: VANILLA_GINGHAM_SCALE,
    fabricType: FabricTypeVanilla.Cotton,
    imageProcessing: [{ type: ImageProcessType.Blur, amount: 10 }],
  };
};

// originally a scottish pattern, but got lumberjack'd into popularity
// also shows up independently throughout history due to red's popularity as natural dye
export const BuffaloCheck: Plaid = {
  id: "buffalo-check",
  name: "Buffalo Check",
  colors: [FabricColor.Black, FabricColor.Red],
  warp: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  weftSameAsWarp: true,
  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
    [FabricTagStylesExpanded.Butch]: 80,
    [FabricTagStylesExpanded.Western]: 80,
  },
  unlockLevel: 1,
  scale: 20,
  fabricType: FabricTypeVanilla.Cotton,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 10 }],
};

// original pattern
// wanted something that looked like pumpkin spice lattes feel
export const AutumnCheck: Plaid = {
  id: "autumn-check",
  name: "Autumn Check",
  colors: [FabricColor.Brown],
  warp: [
    { size: 24, color: RootBeer },
    { size: 24, color: Cream },
    { size: 24, color: Pumpkin },
    { size: 24, color: Cream },
  ],
  weftSameAsWarp: true,
  scale: 16,
  unlockLevel: 8,
  tags: {
    [FabricTagVanilla.Cute]: 50,
    [FabricTagVanilla.Playful]: 50,
    [FabricTagStylesExpanded.Autumn]: 80,
  },
  fabricType: FabricTypeVanilla.Cotton,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 10 }],
};

// Matsusaka city pattern 松阪木綿 枡格子
export const MasuKoushiCheck: Plaid = {
  id: "masu-koushi-check",
  name: "Masu-Koushi Check",
  warp: [
    { size: 32, color: AbyssalBlue },
    { size: 2, color: Cream },
    { size: 32, color: RainyDay },
    { size: 2, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Blue],
  unlockLevel: 12,
  scale: 18,
  tags: {
    [FabricTagStylesExpanded.Asian]: 50,
  },
  fabricType: FabricTypeVanilla.Cotton,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 50 }],
};

export const DustyVioletGingham: Plaid = {
  id: "dusty-violet-gingham",
  name: "Dusty Violet Gingham",
  ...ginghamRecipe(DustyViolet, Cream),
  unlockLevel: 9,
  tags: {
    [FabricTagVanilla.Casual]: 80,
    [FabricTagVanilla.Cute]: 80,
    [FabricTagVanilla.Daywear]: 80,
    [FabricTagVanilla.Romantic]: 50,
    [FabricTagVanilla.Simple]: 35,
  },
};

export const PeanutButterJellyTime: Plaid = {
  id: "peanut-butter-jelly-plaid",
  name: "Peanut Butter & Jelly Gingham",
  unlockLevel: 4,
  ...ginghamRecipe(Oatmeal, Raisin),

  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
    [FabricTagVanilla.Eclectic]: 25,
  },
};

export const RainyDayGingham: Plaid = {
  id: "rainy-day-gingham",
  name: "Rainy Day Gingham",
  unlockLevel: 2,
  ...ginghamRecipe(RainyDay, Cream),

  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
  },
};

export const CappuccinoGingham: Plaid = {
  id: "cappuccino-gingham",
  name: "Cappuccino Gingham",
  unlockLevel: 5,
  ...ginghamRecipe(Cappuccino, Cream),
  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
  },
};

export const SappanwoodGingham: Plaid = {
  id: "sappanwood-gingham",
  name: "Sappanwood Gingham",
  unlockLevel: 6,
  ...ginghamRecipe(Cream, Sappanwood),
  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
  },
};
