import {
  AbyssalBlue,
  Cobalt,
  Cream,
  DarkPine,
  DustyViolet,
  Garnet,
  Oatmeal,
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
import {
  WEAVE_PATTERN_PLAIN,
  WEAVE_PATTERN_TWILL_2_2,
} from "../common/utilityFunctions/weavePattern.ts";
import { Plaid } from "./PlaidDefinition.ts";

// originally highland military, but now open/unrestricted
// B/24 K4 B4 K4 B4 K20 G24 K6 G24 K20 B22 K4 B/4
export const BlackWatchTartan: Plaid = {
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
  name: "Carmichael Tartan",
  colors: [FabricColor.Green, FabricColor.Blue],
  warp: [
    { size: 10, color: Shadow },
    { size: 64, color: Terrestrial },
    { size: 64, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 6, color: Cobalt },
    { size: 6, color: Saffron },
    { size: 6, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 64, color: Cobalt },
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
export const RoyalStewartDress: Plaid = {
  warp: [
    { size: 78, color: Cream },
    { size: 6, color: Cobalt },
    { size: 12, color: Shadow },
    { size: 6, color: Saffron },
    { size: 6, color: Shadow },
    { size: 6, color: Cream },
    { size: 6, color: Shadow },
    { size: 16, color: DarkPine },
    { size: 10, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 6, color: Pomegranate },
    { size: 6, color: Cream },
    { size: 6, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 10, color: Pomegranate },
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
  postProcessing: {
    blurStrength: 30,
  },
  tags: {
    [FabricTagVanilla.Elegant]: 25,
    [FabricTagVanilla.Formal]: 80,
  },
};

// i can't believe it's not burberry!
// burberry sett: K24, W24, K24, LT84, R8
// original colorway
export const BlueberryPlaid: Plaid = {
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
  postProcessing: {
    blurStrength: 50,
  },
};

// this one also definitely isn't burberry
export const OatberryPlaid: Plaid = {
  weftSameAsWarp: true,
  name: "Oatberry Plaid",
  warp: [
    { size: 24, color: Shadow },
    { size: 24, color: Cream },
    { size: 24, color: Shadow },
    { size: 84, color: Oatmeal },
    { size: 8, color: Pomegranate },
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
  postProcessing: {
    blurStrength: 50,
  },
};
