import {
  AbyssalBlue,
  Artichoke,
  Cappuccino,
  DavyGrey,
  DeepIndigo,
  Garnet,
  GreenTea,
  MurasakiPurple,
  Pumpkin,
  RainyDay,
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
  colorStops: [Artichoke, GreenTea, Sunlight, Pumpkin, Cappuccino],
  fabricColors: [FabricColor.Orange, FabricColor.Green],
  unlockLevel: 20,
  fabricType: FabricTypeVanilla.Silk,
  tags: {},
};

// export const PeanutButterJellyAgain: Gradient = {
//   id: "oatmeal-raisin",
//   name: "Sunrise Gradient Silk",
//   colorStops: [Oatmeal, Raisin],
//   fabricColors: [FabricColor.Brown, FabricColor.Purple],
//   unlockLevel: 20,
//   fabricType: FabricTypeVanilla.Silk,
//   tags: {},
// };

// export const HotLava: Gradient = {
//   id: "hot-lava",
//   name: "rename me (hot lava)",
//   colorStops: [Saffron, PersianRed, Garnet],
//   fabricColors: [FabricColor.Yellow],
//   unlockLevel: 10,
//   fabricType: FabricTypeVanilla.Silk,
//   tags: {},
// };
