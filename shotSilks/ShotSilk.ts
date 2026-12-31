import { PaletteColor } from "../common/colorPalette.ts";
import { TagMap } from "../common/referenceData/defaultFabricTags.ts";

export type ShotSilk = {
  id: string;
  name: string;
  mainColor: PaletteColor;
  shineColor: PaletteColor;
  tags?: TagMap;
  unlockLevel: number;
};

export const isShotSilk = (maybe: object): maybe is ShotSilk => {
  return Boolean(
    maybe &&
    "mainColor" in maybe &&
    maybe.mainColor &&
    "shineColor" in maybe &&
    maybe.shineColor,
  );
};
