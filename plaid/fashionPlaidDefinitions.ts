import {
  AbyssalBlue,
  CarnationPink,
  Cobalt,
  Cream,
  DustyViolet,
  Oatmeal,
  PersianRed,
  RainyDay,
  RootBeer,
  SeaGlassTeal,
  Shadow,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { ImageProcessType } from "../common/utilityFunctions/imageProcessing.ts";
import {
  WEAVE_PATTERN_PLAIN,
  WEAVE_PATTERN_TWILL_2_2,
} from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

export const BubblegumPlaid: Plaid = {
  id: "trans-rights-plaid",
  name: "Bubblegum Plaid",
  warp: [
    { size: 48, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 48, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 48, color: Cream },
    { size: 4, color: SeaGlassTeal },
    { size: 8, color: Cream },
    { size: 48, color: SeaGlassTeal },
    { size: 8, color: Cream },
    { size: 4, color: SeaGlassTeal },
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
  id: "dark-pink-lolita-plaid",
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
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 50 }],
};

// original composite of the idea of "those pants every punk wore in the 90s"
export const PunkPlaid: Plaid = {
  id: "punk-alt-red-plaid",
  name: "Punk Plaid",
  warp: [
    { size: 36, color: PersianRed },
    { size: 6, color: Shadow },
    { size: 4, color: Cream },
    { size: 4, color: Shadow },
    { size: 4, color: Cream },
    { size: 6, color: Shadow },
    { size: 36, color: PersianRed },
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
  id: "afternoon-tea-plaid",
  name: "Afternoon Tea Plaid",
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
  fabricType: FabricTypeVanilla.Wool,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  tags: {
    [FabricTagVanilla.Casual]: 50,
    [FabricTagVanilla.Daywear]: 50,
  },
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 10 }],
  unlockLevel: 13,
  scale: 10,
  colors: [FabricColor.Brown],
};

export const BiscuitPlaid: Plaid = {
  id: "biscuit-plaid",
  name: "Biscuit Plaid",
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
  colors: [FabricColor.Brown],
  unlockLevel: 11,
  scale: 10,
  fabricType: FabricTypeVanilla.Cotton,
};

// i can't believe it's not burberry!
// burberry sett: K24, W24, K24, LT84, R8
// original colorway
export const BlueberryPlaid: Plaid = {
  id: "blue-berry-plaid",
  weftSameAsWarp: true,
  name: "Blueberry Plaid",
  warp: [
    { size: 24, color: AbyssalBlue },
    { size: 24, color: Cream },
    { size: 24, color: AbyssalBlue },
    { size: 84, color: DustyViolet },
    { size: 8, color: Cobalt },
    { size: 84, color: DustyViolet },
    { size: 24, color: AbyssalBlue },
    { size: 24, color: Cream },
  ],
  colors: [FabricColor.Purple],
  unlockLevel: 15,
  scale: 5,
  tags: {
    [FabricTagVanilla.Elegant]: 50,
    [FabricTagVanilla.Glamour]: 25,
  },
  weavePattern: WEAVE_PATTERN_PLAIN, // to prevent moire
  fabricType: FabricTypeVanilla.Wool,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 50 }],
};

// this one also definitely isn't burberry
export const OatberryPlaid: Plaid = {
  id: "oat-berry-plaid",
  weftSameAsWarp: true,
  name: "Oatberry Plaid",
  warp: [
    { size: 24, color: Shadow },
    { size: 24, color: Cream },
    { size: 24, color: Shadow },
    { size: 84, color: Oatmeal },
    { size: 8, color: PersianRed },
    { size: 84, color: Oatmeal },
    { size: 24, color: Shadow },
    { size: 24, color: Cream },
  ],
  colors: [FabricColor.Brown],
  unlockLevel: 15,
  scale: 5,
  tags: {
    [FabricTagVanilla.Elegant]: 50,
    [FabricTagVanilla.Glamour]: 25,
  },
  weavePattern: WEAVE_PATTERN_PLAIN, // to prevent moire
  fabricType: FabricTypeVanilla.Wool,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 50 }],
};
