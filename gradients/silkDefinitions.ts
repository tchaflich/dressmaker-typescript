import {
  AbyssalBlue,
  AnilinePurple,
  Artichoke,
  Cappuccino,
  CarnationPink,
  Cream,
  DavyGrey,
  DeepIndigo,
  Garnet,
  GreenTea,
  MurasakiPurple,
  Oatmeal,
  PeachBud,
  Pumpkin,
  RainyDay,
  Raisin,
  Sappanwood,
  Sunlight,
  Terrestrial,
  WoadBlue,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { Gradient } from "./Gradient.ts";

export const MatchaTime: Gradient = {
  id: "matcha",
  name: "Matcha Gradient Silk",
  colorStops: [Terrestrial, Artichoke, GreenTea],
  fabricColors: [FabricColor.Green],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const MistyMountains: Gradient = {
  id: "misty-mountains",
  name: "Misty Mountains Gradient Silk",
  colorStops: [DeepIndigo, WoadBlue, GreenTea],
  fabricColors: [FabricColor.Blue, FabricColor.Green],
  unlockLevel: 24,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const RenameMeMoodyDark: Gradient = {
  id: "moody-dark",
  name: "Boudoir Gradient Silk",
  colorStops: [AbyssalBlue, MurasakiPurple, Garnet],
  fabricColors: [FabricColor.Blue, FabricColor.Purple, FabricColor.Red],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const Nimbus: Gradient = {
  id: "nimbus",
  name: "Nimbus Gradient Silk",
  colorStops: [DavyGrey, RainyDay, WoadBlue, DeepIndigo],
  fabricColors: [FabricColor.Grey, FabricColor.Blue],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const PumpkinPatch: Gradient = {
  id: "pumpkin-patch",
  name: "Pumpkin Patch Gradient Silk",
  colorStops: [Artichoke, Sunlight, Pumpkin, Cappuccino],
  fabricColors: [FabricColor.Orange, FabricColor.Green],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const PeachesAndCream: Gradient = {
  id: "peaches-and-cream",
  name: "Peaches & Cream Gradient Silk",
  colorStops: [PeachBud, Cream],
  fabricColors: [FabricColor.Pink],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

export const Grapevine: Gradient = {
  id: "grapevine",
  name: "Grapevine Gradient Silk",
  colorStops: [Raisin, Raisin, Cream, GreenTea, Terrestrial, Terrestrial],
  fabricColors: [FabricColor.Purple, FabricColor.Green],
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
  unlockLevel: 20,
};

export const Ametrine: Gradient = {
  id: "ametrine",
  name: "Ametrine Gradient Silk",
  colorStops: [MurasakiPurple, Raisin, Cream, Sunlight],
  fabricColors: [FabricColor.Purple, FabricColor.Yellow],
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
  unlockLevel: 20,
};

export const PinkLemonade: Gradient = {
  id: "morning-lotus",
  name: "Pink Lemonade Gradient Silk",
  colorStops: [Cream, Sunlight, CarnationPink, Sappanwood],
  fabricColors: [FabricColor.Yellow, FabricColor.Pink],
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
  unlockLevel: 20,
};

export const AnilineWoad: Gradient = {
  id: "aniline-woad",
  name: "Aniline-Woad Gradient Silk",
  colorStops: [AnilinePurple, WoadBlue],
  fabricColors: [FabricColor.Purple, FabricColor.Blue],
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
  unlockLevel: 20,
};

export const PeanutButterJellyAgain: Gradient = {
  id: "oatmeal-raisin",
  name: "Lunchtime Gradient Silk",
  colorStops: [Oatmeal, Raisin],
  fabricColors: [FabricColor.Brown, FabricColor.Purple],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};
