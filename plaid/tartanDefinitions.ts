import {
  AbyssalBlue,
  Cobalt,
  Cream,
  DarkPine,
  DeepIndigo,
  Garnet,
  PersianRed,
  Pomegranate,
  RainyDay,
  Saffron,
  Shadow,
  Terrestrial,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { ImageProcessType } from "../common/utilityFunctions/imageProcessing.ts";
import { WEAVE_PATTERN_TWILL_2_2 } from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

// originally highland military, but now open/unrestricted
// B/24 K4 B4 K4 B4 K20 G24 K6 G24 K20 B22 K4 B/4
export const BlackWatchTartan: Plaid = {
  id: "black-watch-tartan",
  name: "Black Watch Tartan",
  colors: [FabricColor.Green, FabricColor.Blue],
  warp: [
    { size: 24, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 24, color: Shadow },
    { size: 24, color: DarkPine },
    { size: 6, color: Shadow },
    { size: 24, color: DarkPine },
    { size: 20, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 20, color: Shadow },
    { size: 24, color: DarkPine },
    { size: 6, color: Shadow },
    { size: 24, color: DarkPine },
    { size: 24, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
  ],
  weftSameAsWarp: true,
  tags: {
    [FabricTagStylesExpanded.Butch]: 50,
    [FabricTagVanilla.Elaborate]: 25,
  },
  scale: 3,
  unlockLevel: 10,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

// clan tartan (Carmichael)
// K/10 G64 B64 R6 B6 Y/6
export const CarmichaelTartan: Plaid = {
  id: "carmichael-clan-tartan",
  name: "Carmichael Tartan",
  colors: [FabricColor.Green, FabricColor.Blue],
  warp: [
    { size: 10, color: Shadow },
    { size: 64, color: Terrestrial },
    { size: 64, color: DeepIndigo },
    { size: 6, color: Pomegranate },
    { size: 6, color: DeepIndigo },
    { size: 6, color: Saffron },
    { size: 6, color: DeepIndigo },
    { size: 6, color: Pomegranate },
    { size: 64, color: DeepIndigo },
    { size: 64, color: Terrestrial },
  ],
  weftSameAsWarp: true,
  scale: 6,
  unlockLevel: 3,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

// clan tartan (Lindsay) though frequently worn as open
// DG40 DB4 DG4 DB4 DG4 DB16 DR48 DB4 DR6
export const LindsayTartan: Plaid = {
  id: "lindsay-clan-tartan",
  name: "Lindsay Tartan",
  warp: [
    { size: 40, color: DarkPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: DarkPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: DarkPine },
    { size: 16, color: AbyssalBlue },
    { size: 48, color: Garnet },
    { size: 4, color: AbyssalBlue },
    { size: 6, color: Garnet },
    { size: 4, color: AbyssalBlue },
    { size: 48, color: Garnet },
    { size: 16, color: AbyssalBlue },
    { size: 4, color: DarkPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: DarkPine },
    { size: 4, color: AbyssalBlue },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Green, FabricColor.Red],
  scale: 8,
  unlockLevel: 14,
  tags: {
    [FabricTagVanilla.Professional]: 25,
    [FabricTagVanilla.Elegant]: 10,
    [FabricTagVanilla.Elaborate]: 25,
  },
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

// fashion tartan, mostly worn by dancers
// reconstructed from google images, the sett is restricted
export const AngleBlueTartan: Plaid = {
  id: "angle-blue-dance-tartan",
  name: "Angle Blue Tartan",
  warp: [
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 16, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 56, color: RainyDay },
    { size: 6, color: Cream },
    { size: 56, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 16, color: RainyDay },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Blue],
  tags: {
    [FabricTagVanilla.Playful]: 25,
    [FabricTagVanilla.Daywear]: 50,
    [FabricTagVanilla.Elegant]: 10,
  },
  scale: 10,
  unlockLevel: 18,
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

// clan dress tartan, aka "loud macleod"
// K/32 Y4 K32 Y48 R/4
export const MacLeodTartan: Plaid = {
  id: "macleod-clan-tartan",
  name: "MacLeod Tartan",
  warp: [
    { size: 32, color: Shadow },
    { size: 4, color: Saffron },
    { size: 32, color: Shadow },
    { size: 48, color: Saffron },
    { size: 4, color: Pomegranate },
    { size: 48, color: Saffron },
    { size: 32, color: Shadow },
    { size: 4, color: Saffron },
  ],
  weftSameAsWarp: true,
  colors: [FabricColor.Yellow],
  unlockLevel: 6,
  scale: 10,
  tags: {
    [FabricTagVanilla.Eclectic]: 50,
    [FabricTagVanilla.Elaborate]: 10,
  },
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  fabricType: FabricTypeVanilla.Wool,
};

// W78 B6 K12 Y6 K6 W6 K6 G16 R10 K6 R6 W6
export const RoyalStewartDressTartan: Plaid = {
  id: "royal-stewart-dress-tartan",
  warp: [
    { size: 78, color: Cream },
    { size: 6, color: Cobalt },
    { size: 12, color: Shadow },
    { size: 6, color: Saffron },
    { size: 6, color: Shadow },
    { size: 6, color: Cream },
    { size: 6, color: Shadow },
    { size: 16, color: DarkPine },
    { size: 10, color: PersianRed },
    { size: 6, color: Shadow },
    { size: 6, color: PersianRed },
    { size: 6, color: Cream },
    { size: 6, color: PersianRed },
    { size: 6, color: Shadow },
    { size: 10, color: PersianRed },
    { size: 16, color: DarkPine },
    { size: 6, color: Shadow },
    { size: 6, color: Cream },
    { size: 6, color: Shadow },
    { size: 6, color: Saffron },
    { size: 12, color: Shadow },
    { size: 6, color: Cobalt },
  ],
  weavePattern: WEAVE_PATTERN_TWILL_2_2,
  weftSameAsWarp: true,
  name: "Royal Stewart Dress Tartan",
  colors: [FabricColor.White, FabricColor.Red],
  fabricType: FabricTypeVanilla.Wool,
  unlockLevel: 11,
  scale: 8,
  imageProcessing: [{ type: ImageProcessType.Blur, amount: 30 }],
  tags: {
    [FabricTagVanilla.Elegant]: 25,
    [FabricTagVanilla.Formal]: 80,
  },
};
