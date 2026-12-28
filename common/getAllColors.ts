import lodash from "lodash";
import * as colors from "./colorPalette.ts";

const isColor = (maybe: object): maybe is colors.PaletteColor => {
  // quack quack
  return Boolean(
    "id" in maybe &&
    maybe.id &&
    "code" in maybe &&
    maybe.code &&
    "name" in maybe &&
    maybe.name &&
    "colorCategory" in maybe &&
    maybe.colorCategory,
  );
};

export const getAllColors = (): colors.PaletteColor[] => {
  return lodash.values(colors).filter(isColor);
};
