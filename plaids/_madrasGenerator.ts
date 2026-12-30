import lodash from "lodash";
import {
  Cream,
  MurasakiPurple,
  PaletteColor,
  PeachBud,
  Pomegranate,
  Raisin,
  Sappanwood,
} from "../common/colorPalette.ts";
import { PlaidStripe } from "./PlaidDefinition.ts";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const generateMadras = (colors: PaletteColor[], targetSize: number) => {
  const warp: PlaidStripe[] = [];
  const weft: PlaidStripe[] = [];

  let currentWarpSize = 0;
  while (currentWarpSize < targetSize) {
    const whichColor = lodash.sample(colors) as PaletteColor;
    if (whichColor.code === warp[warp.length - 1]?.color.code) {
      continue;
    }
    const howBig = Math.round(Math.random() * 10) * 2 + 2;
    warp.push({ size: howBig, color: whichColor });
    currentWarpSize += howBig;
  }
  let currentWeftSize = 0;
  while (currentWeftSize < targetSize) {
    const whichColor = lodash.sample(colors) as PaletteColor;
    if (whichColor.code === weft[weft.length - 1]?.color.code) {
      continue;
    }
    const howBig = Math.round(Math.random() * 10) * 2 + 2;
    weft.push({ size: howBig, color: whichColor });
    currentWeftSize += howBig;
  }

  if (currentWarpSize < currentWeftSize) {
    warp.push({
      size: currentWeftSize - currentWarpSize,
      color: lodash.sample(colors) as PaletteColor,
    });
  } else if (currentWeftSize < currentWarpSize) {
    weft.push({
      size: currentWarpSize - currentWeftSize,
      color: lodash.sample(colors) as PaletteColor,
    });
  }

  console.log({
    warp,
    weft,
  });

  const warpPasta = warp
    .map(
      (stripe) =>
        `{size: ${stripe.size}, color: ${stripe.color.name.replace(/ /g, "")}},`,
    )
    .join("");
  const weftPasta = weft
    .map(
      (stripe) =>
        `{size: ${stripe.size}, color: ${stripe.color.name.replace(/ /g, "")}},`,
    )
    .join("");

  console.log({
    warp: warpPasta,
    weft: weftPasta,
  });
};

generateMadras(
  [Cream, Sappanwood, Pomegranate, PeachBud, MurasakiPurple, Raisin],
  300,
);
