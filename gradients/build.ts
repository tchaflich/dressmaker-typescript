import AdmZip from "adm-zip";
import chalk from "chalk";
import { existsSync, mkdirSync } from "fs";
import { writeFile } from "fs/promises";
import lodash from "lodash";
import { rimrafSync } from "rimraf";
import sharp from "sharp";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";
import {
  getDefaultBaseFabric,
  getDefaultOpaqueMaterialProperties,
} from "../common/referenceData/fabricDefaultValues.ts";
import { getDefaultFabricCost } from "../common/referenceData/fabricPrice.ts";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { colorArrayToBuffer } from "../common/utilityFunctions/colorArrayToBuffer.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import { Gradient, isGradient } from "./Gradient.ts";
import { generateGradient } from "./generateGradient.ts";
import * as silkGradients from "./silkDefinitions.ts";

const BUILD_LOCATION = "build/gradients";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Gradients"));

const VERSION = "0.1.0";

const TARGET_HEIGHT = 512;
const TARGET_WIDTH = 20; // 1 for prod, 20 for debug
const GRADIENT_MATERIAL_SCALE = 0.765;

const sections: Array<{
  gradients: Gradient[];
  sectionID: string;
  sectionName: string;
}> = [
  {
    gradients: lodash.values(silkGradients).filter(isGradient),
    sectionID: "silk",
    sectionName: "Silk",
  },
];

sections.forEach(({ gradients, sectionID, sectionName }) => {
  mkdirSync(`${BUILD_LOCATION}/${sectionID}-img`, { recursive: true });

  const imagePromises: Array<Promise<unknown>> = [];
  const table = new FabricTable();

  const bbcode = new BBCodeTable<{ fabric: Fabric; gradient: Gradient }>();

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
      flatColorArray.map((a) => new Array(TARGET_WIDTH).fill(a)),
    );
    const img = sharp(buffer, {
      raw: {
        width,
        height,
        channels: 4,
      },
    });
    imagePromises.push(
      img.png().toFile(`${BUILD_LOCATION}/${sectionID}-img/${gradient.id}.png`),
    );

    const fabric: Fabric = {
      id: `${gradient.id}`,
      name: gradient.name,
      cost: getDefaultFabricCost(FabricTypeVanilla.Silk),
      unlockLevel: gradient.unlockLevel,
      baseFabric: getDefaultBaseFabric(FabricTypeVanilla.Silk),
      fabricType: FabricTypeVanilla.Silk,
      colors: gradient.fabricColors,
      texture: `img/${gradient.id}.png`,
      tagWeights: tagMapToWeightsList({
        ...getDefaultFabricTags(FabricTypeVanilla.Silk),
        ...gradient.tags,
      }),
      material: {
        ...getDefaultOpaqueMaterialProperties(FabricTypeVanilla.Silk),
        mainTextureScale: [GRADIENT_MATERIAL_SCALE, GRADIENT_MATERIAL_SCALE],
      },
    };

    table.addFabric(fabric);
    bbcode.addRow({ fabric, gradient });
  });

  console.log(
    `Creating ${chalk.green(table.getAllFabrics().length)} ${chalk.blue(sectionName)} gradient fabrics`,
  );

  const vanillaModJSON: ModLoaderJSON = {
    id: `alsciaucat-gradients-${sectionID}`,
    name: `Alsciaucat's ${sectionName} Gradients`,
    author: "alsciaucat",
    version: "0.1.0",
    description: `A collection of gradient fabrics`,
    banner: "pack-banner.png",
    icon: "icon.png",
    fabrics: table.getOnlyVanillaFabrics(),
  };
  const stylesExpandedModJSON: ModLoaderJSON = {
    id: `alsciaucat-gradients-${sectionID}`,
    name: `Alsciaucat's ${sectionName} Gradients - Styles Expanded Edition`,
    author: "alsciaucat",
    version: "0.1.0",
    description: `A collection of gradient fabrics. Includes Styles Expanded tags!`,
    banner: "pack-banner.png",
    icon: "icon.png",
    fabrics: table.getAllFabrics(),
  };

  writeFile(
    `${BUILD_LOCATION}/gradient-${sectionID}-vanilla.json`,
    JSON.stringify(vanillaModJSON, null, 2),
  );
  writeFile(
    `${BUILD_LOCATION}/gradient-${sectionID}-se.json`,
    JSON.stringify(stylesExpandedModJSON, null, 2),
  );

  bbcode.setColumns([
    { header: "Name", getFromRow: (row) => row.fabric.name },
    { header: "Cost", getFromRow: (row) => row.fabric.cost },
    {
      header: "Unlock Level",
      getFromRow: (row) =>
        BBCodeTable.formatUnlockLevel(row.fabric.unlockLevel),
    },
    {
      header: "Tags",
      getFromRow: (row) =>
        row.fabric.tagWeights
          .map(({ tag, weight }) => BBCodeTable.formatTag(tag, weight))
          .join(", "),
    },
    {
      header: "Colors",
      getFromRow: (row) => {
        return lodash
          .uniq(row.gradient.colorStops)
          .sort((a, b) => (a.name > b.name ? 1 : -1))
          .map((color) => BBCodeTable.formatCoordinatingColor(color))
          .join(", ");
      },
    },
  ]);
  bbcode.sortRows((a, b) => {
    if (a.fabric.unlockLevel !== b.fabric.unlockLevel) {
      return a.fabric.unlockLevel - b.fabric.unlockLevel;
    }
    return a.fabric.name < b.fabric.name ? -1 : 1;
  });
  writeFile(
    `${BUILD_LOCATION}/gradient-${sectionID}.bbcode`,
    bbcode.printTable(),
  );

  Promise.all(imagePromises).then(() => {
    const baseArchive = new AdmZip();
    baseArchive.addLocalFolder(`${BUILD_LOCATION}/${sectionID}-img`, "img");

    const packBannerFilename = `gradients/assets/${sectionID}-banner.png`;
    if (existsSync(packBannerFilename)) {
      baseArchive.addLocalFile(packBannerFilename, "", "pack-banner.png");
    } else {
      console.warn(
        chalk.yellow(`Missing banner for ${sectionName} gradient pack`),
      );
      baseArchive.addLocalFile(
        "assets/placeholder-pack-banner.png",
        "",
        "pack-banner.png",
      );
    }

    const packIconFilename = `gradients/assets/${sectionID}-icon.png`;
    if (existsSync(packIconFilename)) {
      baseArchive.addLocalFile(packIconFilename, "", "icon.png");
    } else {
      console.warn(
        chalk.yellow(`Missing icon for ${sectionName} gradient pack`),
      );
      baseArchive.addLocalFile("assets/placeholder-icon.png", "", "icon.png");
    }

    const vanillaArchive = new AdmZip(baseArchive.toBuffer());
    vanillaArchive.addFile("mod.json", JSON.stringify(vanillaModJSON));
    vanillaArchive.writeZip(
      `${BUILD_LOCATION}/alsciaucat-${sectionID}-gradient-${VERSION}.zip`,
    );

    const stylesExpandedArchive = new AdmZip(baseArchive.toBuffer());
    stylesExpandedArchive.addFile(
      "mod.json",
      JSON.stringify(stylesExpandedModJSON),
    );
    stylesExpandedArchive.writeZip(
      `${BUILD_LOCATION}/alsciaucat-${sectionID}-gradient-styles-expanded-${VERSION}.zip`,
    );
  });
});
