import chalk from "chalk";
import { mkdirSync } from "fs";
import { rimrafSync } from "rimraf";
import lodash from "lodash";
import * as gradientDefinitions from "./gradientDefinitions.ts";
import { Gradient, isGradient } from "./Gradient.ts";
import { generateGradient } from "./generateGradient.ts";
import { colorArrayToBuffer } from "../common/utilityFunctions/colorArrayToBuffer.ts";
import sharp from "sharp";

const BUILD_LOCATION = "build/gradients";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });
mkdirSync(`${BUILD_LOCATION}/img`, { recursive: true });

console.log(chalk.bold.blue("Building Gradients"));

const VERSION = "0.1.0";

const gradients: Gradient[] = lodash
  .values(gradientDefinitions)
  .filter(isGradient);

const TARGET_HEIGHT = 512;
const GRADIENT_MATERIAL_SCALE = 0.765;

const imagePromises: Array<Promise<unknown>> = [];

gradients.forEach((gradient) => {
  const stepsEach = Math.floor(
    TARGET_HEIGHT / (gradient.colorStops.length - 1),
  );
  let flatColorArray: string[] = [];
  gradient.colorStops.slice(0, -1).forEach((paletteColor, colorIndex) => {
    const startColor = paletteColor.code;
    const endColor = gradient.colorStops[colorIndex + 1].code;
    const gradientArrayFill = generateGradient({
      startColor,
      endColor,
      steps: stepsEach,
    });
    flatColorArray = flatColorArray.slice(0, -1).concat(gradientArrayFill);
  });

  const { buffer, width, height } = colorArrayToBuffer(
    flatColorArray.map((a) => [a]),
  );
  const img = sharp(buffer, {
    raw: {
      width,
      height,
      channels: 4,
    },
  });
  imagePromises.push(
    img.png().toFile(`${BUILD_LOCATION}/img/${gradient.id}.png`),
  );
});

Promise.all(imagePromises).then((data) => {
  console.log(data);
});
