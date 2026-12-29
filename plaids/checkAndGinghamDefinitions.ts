import {
  AbyssalBlue,
  Cream,
  DustyViolet,
  Oatmeal,
  Pomegranate,
  Pumpkin,
  RainyDay,
  Raisin,
  RootBeer,
  Shadow,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { WEAVE_PATTERN_PLAIN } from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

// originally a scottish pattern, but got lumberjack'd into popularity
// also shows up independently throughout history due to red's popularity as natural dye
export const BuffaloCheck: Plaid = {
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
  postProcessing: {
    blurStrength: 10,
  },
};

// original pattern
// wanted something that looked like pumpkin spice lattes feel
export const AutumnCheck: Plaid = {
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
  postProcessing: {
    blurStrength: 10,
  },
};

// Matsusaka city pattern 松阪木綿 枡格子
export const MasuKoushiCheck: Plaid = {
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
  postProcessing: {
    blurStrength: 50,
  },
};

export const DustyVioletGingham: Plaid = {
  name: "Dusty Violet Gingham",
  weftSameAsWarp: true,
  warp: [
    { size: 24, color: DustyViolet },
    { size: 24, color: Cream },
  ],
  colors: [FabricColor.Purple],
  unlockLevel: 9,
  weavePattern: WEAVE_PATTERN_PLAIN,
  fabricType: FabricTypeVanilla.Cotton,
  scale: 20,
  tags: {
    [FabricTagVanilla.Casual]: 80,
    [FabricTagVanilla.Cute]: 80,
    [FabricTagVanilla.Daywear]: 80,
    [FabricTagVanilla.Romantic]: 50,
  },
};

export const OatmealRaisinCheck: Plaid = {
  name: "Oatmeal Raisin Check",
  colors: [FabricColor.Brown, FabricColor.Purple],
  warp: [
    { size: 24, color: Oatmeal },
    { size: 24, color: Raisin },
  ],
  weftSameAsWarp: true,
  tags: {
    [FabricTagVanilla.Workwear]: 80,
    [FabricTagVanilla.Simple]: 10,
  },
  unlockLevel: 1,
  scale: 20,
  fabricType: FabricTypeVanilla.Cotton,
  postProcessing: {
    blurStrength: 10,
  },
};
