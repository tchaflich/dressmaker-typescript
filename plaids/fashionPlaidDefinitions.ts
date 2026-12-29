import {
  CarnationPink,
  Cream,
  DarkPine,
  Oatmeal,
  Pomegranate,
  RainyDay,
  RootBeer,
  SeaFoam,
  Shadow,
  Terrestrial,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import {
  WEAVE_PATTERN_PLAIN,
  WEAVE_PATTERN_TWILL_2_2,
} from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

// original pattern
// wanted a tattersall and something spring-ish
export const SpringTattersall: Plaid = {
  name: "Spring Tattersall",
  warp: [
    { size: 4, color: DarkPine },
    { size: 26, color: Cream },
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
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

// not really complex enough to be considered "a design"
// but I did think of it myself
export const MonochromeWindowpanePlaid: Plaid = {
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
    { size: 46, color: Shadow },
  ],
  weftSameAsWarp: true,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Cotton,
};

// trans rights
export const BubblegumPlaid: Plaid = {
  name: "Bubblegum Plaid",
  warp: [
    { size: 48, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 48, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 48, color: Cream },
    { size: 4, color: SeaFoam },
    { size: 8, color: Cream },
    { size: 48, color: SeaFoam },
    { size: 8, color: Cream },
    { size: 4, color: SeaFoam },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.White, FabricColor.Pink, FabricColor.Blue],
  unlockLevel: 20,
  scale: 10,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Cotton,
  tags: {
    [FabricTagVanilla.Romantic]: 25,
  },
};

// inspired by assorted pink gothic lolita plaids
// eyeballed from google image results
export const DarkPinkPlaid: Plaid = {
  name: "Dark Pink Plaid",
  warp: [
    { size: 40, color: Shadow },
    { size: 4, color: Cream },
    { size: 8, color: Shadow },
    { size: 4, color: CarnationPink },
    { size: 4, color: Shadow },

    { size: 18, color: CarnationPink },
    { size: 2, color: Shadow },
    { size: 2, color: CarnationPink },
    { size: 2, color: Shadow },
    { size: 18, color: CarnationPink },

    { size: 4, color: Shadow },
    { size: 4, color: CarnationPink },
    { size: 8, color: Shadow },
    { size: 4, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Pink],
  unlockLevel: 7,
  scale: 10,
  tags: {
    [FabricTagVanilla.Gothic]: 50,
    [FabricTagVanilla.Cute]: 80,
    [FabricTagVanilla.Elaborate]: 10,
    [FabricTagStylesExpanded.Lolita]: 25,
    [FabricTagStylesExpanded.Modern]: 25,
  },
  weavePattern: WEAVE_PATTERN_PLAIN,
  fabricType: FabricTypeVanilla.Cotton,
  postProcessing: {
    blurStrength: 50,
  },
};

// original composite of the idea of "those pants every punk wore in the 90s"
export const PunkPlaid: Plaid = {
  name: "Punk Plaid",
  warp: [
    { size: 36, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 4, color: Cream },
    { size: 4, color: Shadow },
    { size: 4, color: Cream },
    { size: 6, color: Shadow },
    { size: 36, color: Pomegranate },
    { size: 8, color: Shadow },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Red],
  unlockLevel: 5,
  scale: 8,
  tags: {
    [FabricTagVanilla.Casual]: 50,
    [FabricTagStylesExpanded.Alternative]: 50,
    [FabricTagStylesExpanded.Punk]: 10,
  },
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Cotton,
};

export const AfternoonTeaPlaid: Plaid = {
  weftSameAsWarp: true,
  warp: [
    {
      size: 16,
      color: RootBeer,
    },
    { size: 8, color: Oatmeal },
    { size: 24, color: Cream },
    { size: 72, color: Oatmeal },
    { size: 98, color: Cream },
    { size: 16, color: RainyDay },
    { size: 98, color: Cream },
    { size: 72, color: Oatmeal },
    { size: 24, color: Cream },
    { size: 8, color: Oatmeal },
  ],
  name: "Afternoon Tea Plaid",
  fabricType: FabricTypeVanilla.Wool,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  tags: {
    [FabricTagVanilla.Casual]: 50,
    [FabricTagVanilla.Daywear]: 50,
  },
  postProcessing: {
    blurStrength: 10,
  },
  unlockLevel: 13,
  scale: 10,
  colors: [FabricColor.Brown],
};

export const BiscuitPlaid: Plaid = {
  weftSameAsWarp: true,
  warp: [
    { size: 32, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 16, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 16, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 32, color: Oatmeal },
    { size: 8, color: Cream },
  ],
  name: "Biscuit Plaid",
  colors: [FabricColor.Brown],
  unlockLevel: 11,
  scale: 10,
  fabricType: FabricTypeVanilla.Cotton,
};
