import AdmZip from "adm-zip";
import chalk from "chalk";
import lodash from "lodash";
import { existsSync, mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import sharp from "sharp";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";
import {
  getDefaultBaseFabric,
  getDefaultOpaqueMaterialProperties,
} from "../common/referenceData/fabricDefaultValues.ts";
import { getDefaultFabricCost } from "../common/referenceData/fabricPrice.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../common/referenceData/FabricTag.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { colorArrayToBuffer } from "../common/utilityFunctions/colorArrayToBuffer.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { processImage } from "../common/utilityFunctions/imageProcessing.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import * as checks from "./checkAndGinghamDefinitions.ts";
import * as fashion from "./fashionPlaidDefinitions.ts";
import * as grids from "./gridPlaidDefinitions.ts";
import * as madras from "./madrasDefinitions.ts";
import { isPlaid, Plaid } from "./PlaidDefinition.ts";
import { plaidToColorArray } from "./plaidToColorArray.ts";
import * as tartans from "./tartanDefinitions.ts";

const BUILD_LOCATION = "build/plaids";
const VERSION = "0.1.0";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Plaids"));

const sections: Array<{
  id: string;
  name: string;
  fabrics: Array<Plaid>;
  packIcon?: string; // fabric id
}> = [
  {
    id: "tartans",
    name: "Tartan",
    fabrics: lodash.values(tartans).filter(isPlaid),
    packIcon: "black-watch-tartan",
  },
  {
    id: "checks",
    name: "Checks & Gingham",
    fabrics: lodash.values(checks).filter(isPlaid),
    packIcon: "buffalo-check",
  },
  {
    id: "madras",
    name: "Madras",
    fabrics: lodash.values(madras).filter(isPlaid),
    packIcon: "candy-madras",
  },
  {
    id: "fashion",
    name: "Fashion Plaid",
    fabrics: lodash.values(fashion).filter(isPlaid),
    packIcon: "blue-berry-plaid",
  },
  {
    id: "grid",
    name: "Grid",
    fabrics: lodash.values(grids).filter(isPlaid),
    packIcon: "holly-red-green-tattersall",
  },
];

sections.forEach(
  async ({ id: sectionID, name: sectionName, fabrics, packIcon }) => {
    console.log(
      `Creating ${chalk.green(fabrics.length)} ${chalk.cyan(sectionName)} fabrics`,
    );

    mkdirSync(`${BUILD_LOCATION}/${sectionID}-img`, { recursive: true });

    const table = new FabricTable();
    const imagePromises: Array<Promise<unknown>> = [];

    const bbcode = new BBCodeTable<{ fabric: Fabric; plaid: Plaid }>();

    fabrics.forEach((plaid) => {
      const colorArray = plaidToColorArray(plaid);
      const { buffer, width, height } = colorArrayToBuffer(colorArray);

      const img = sharp(buffer, {
        raw: {
          width,
          height,
          channels: 4,
        },
      });

      if (plaid.imageProcessing) {
        processImage(img, plaid.imageProcessing);
      }

      imagePromises.push(
        img.png().toFile(`${BUILD_LOCATION}/${sectionID}-img/${plaid.id}.png`),
      );

      const fabric: Fabric = {
        id: plaid.id,
        name: plaid.name,
        colors: plaid.colors,
        unlockLevel: plaid.unlockLevel,
        cost: getDefaultFabricCost(plaid.fabricType),
        baseFabric: getDefaultBaseFabric(plaid.fabricType),
        fabricType: plaid.fabricType,
        tagWeights: tagMapToWeightsList({
          [FabricTagVanilla.Patterned]: 100,
          [FabricTagStylesExpanded.Geometric]: 100,
          ...getDefaultFabricTags(plaid.fabricType),
          ...plaid.tags,
        }),
        texture: `img/${plaid.id}.png`,
        material: {
          ...getDefaultOpaqueMaterialProperties(plaid.fabricType),
          mainTextureScale: [plaid.scale, plaid.scale],
        },
      };
      table.addFabric(fabric);
      bbcode.addRow({
        fabric,
        plaid,
      });
    });

    const vanillaModJSON: ModLoaderJSON = {
      id: `alsciaucat-plaids-${sectionID}`,
      name: `Alsciaucat's Plaids - ${sectionName}`,
      author: "alsciaucat",
      version: "0.1.0",
      description: `A collection of ${sectionName} fabrics`,
      banner: "pack-banner.png",
      icon: "icon.png",
      fabrics: table.getOnlyVanillaFabrics(),
    };
    const stylesExpandedModJSON: ModLoaderJSON = {
      id: `alsciaucat-plaids-${sectionID}`,
      name: `Alsciaucat's Plaids - ${sectionName} - Styles Expanded Edition`,
      author: "alsciaucat",
      version: "0.1.0",
      description: `A collection of ${sectionName} fabrics. Includes Styles Expanded tags!`,
      banner: "pack-banner.png",
      icon: "icon.png",
      fabrics: table.getAllFabrics(),
    };

    writeFile(
      `${BUILD_LOCATION}/${sectionID}-vanilla.json`,
      JSON.stringify(vanillaModJSON, null, 2),
    );
    writeFile(
      `${BUILD_LOCATION}/${sectionID}-se.json`,
      JSON.stringify(stylesExpandedModJSON, null, 2),
    );

    // bbcode.setRows(table.getAllFabrics());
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
          const paletteColors = lodash
            .uniq([
              ...row.plaid.warp.map(({ color }) => color),
              ...(row.plaid.weft
                ? row.plaid.weft.map(({ color }) => color)
                : []),
            ])
            .sort((a, b) => (a.name < b.name ? -1 : 1));
          return paletteColors
            .map(BBCodeTable.formatCoordinatingColor)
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
    writeFile(`${BUILD_LOCATION}/${sectionID}.bbcode`, bbcode.printTable());

    Promise.all(imagePromises).then(() => {
      const baseArchive = new AdmZip();
      baseArchive.addLocalFolder(`${BUILD_LOCATION}/${sectionID}-img`, "img");

      const packBannerFilename = `plaids/assets/${sectionID}-banner.png`;
      if (existsSync(packBannerFilename)) {
        baseArchive.addLocalFile(packBannerFilename, "", "pack-banner.png");
      } else {
        console.warn(chalk.yellow(`Missing banner for ${sectionID}`));
        baseArchive.addLocalFile(
          "assets/placeholder-pack-banner.png",
          "",
          "pack-banner.png",
        );
      }

      const packIconFilename = `${BUILD_LOCATION}/${sectionID}-img/${packIcon}.png`;
      if (existsSync(packIconFilename)) {
        baseArchive.addLocalFile(packIconFilename, "", "icon.png");
      } else {
        console.warn(
          chalk.yellow(`Missing banner for ${sectionID} / ${packIcon}`),
        );
        baseArchive.addLocalFile("assets/placeholder-icon.png", "", "icon.png");
      }

      const vanillaArchive = new AdmZip(baseArchive.toBuffer());
      vanillaArchive.addFile("mod.json", JSON.stringify(vanillaModJSON));
      vanillaArchive.writeZip(
        `${BUILD_LOCATION}/alsciaucat-plaids-${sectionID}-${VERSION}.zip`,
      );

      const stylesExpandedArchive = new AdmZip(baseArchive.toBuffer());
      stylesExpandedArchive.addFile(
        "mod.json",
        JSON.stringify(stylesExpandedModJSON),
      );
      stylesExpandedArchive.writeZip(
        `${BUILD_LOCATION}/alsciaucat-plaids-${sectionID}-styles-expanded-${VERSION}.zip`,
      );
    });
  },
);
