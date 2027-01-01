import { PaletteColor } from "../common/colorPalette.ts";
import { TagMap } from "../common/referenceData/defaultFabricTags.ts";
import { FabricColor } from "../common/referenceData/FabricColor.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";

export type Gradient = {
  id: string;
  name: string;
  fabricType: FabricTypeVanilla;
  fabricColors: [FabricColor, FabricColor?, FabricColor?];
  colorStops: PaletteColor[];
  tags?: TagMap;
  unlockLevel: number;
};

export const isGradient = (maybe: object): maybe is Gradient => {
  return (
    maybe &&
    "colorStops" in maybe &&
    maybe.colorStops &&
    "length" in (maybe.colorStops as Array<unknown>)
  );
};
