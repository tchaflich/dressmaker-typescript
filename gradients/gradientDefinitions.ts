import {
  Artichoke,
  DeepIndigo,
  GreenTea,
  Oatmeal,
  Raisin,
  WoadBlue,
} from "../common/colorPalette.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import { Gradient } from "./Gradient.ts";

export const MatchaTime: Gradient = {
  id: "matcha",
  name: "Matcha",
  colorStops: [Artichoke, GreenTea],
  fabricColors: [FabricColor.Green],
  unlockLevel: 20,
  tags: {},
};

export const MistyMountains: Gradient = {
  id: "misty-mountains",
  name: "Misty Mountains",
  colorStops: [DeepIndigo, WoadBlue, GreenTea],
  fabricColors: [FabricColor.Blue, FabricColor.Green],
  unlockLevel: 24,
  tags: {},
};

export const PeanutButterJellyAgain: Gradient = {
  id: "oatmeal-raisin",
  name: "rename me",
  colorStops: [Oatmeal, Raisin],
  fabricColors: [FabricColor.Brown, FabricColor.Purple],
  unlockLevel: 20,
  tags: {},
};
