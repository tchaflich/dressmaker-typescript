import AdmZip from "adm-zip";
import chalk from "chalk";
import Color from "color";
import { existsSync, mkdirSync } from "fs";
import { writeFile } from "fs/promises";
import lodash from "lodash";
import { rimrafSync } from "rimraf";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { getDefaultOpaqueMaterialProperties } from "../common/referenceData/fabricDefaultValues.ts";
import { getDefaultFabricCost } from "../common/referenceData/fabricPrice.ts";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { isShotSilk } from "./ShotSilk.ts";
import * as definitions from "./definitions.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";

const BUILD_LOCATION = "build/shotSilks";
const VERSION = "0.1.0";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Shot Silks"));

const shotSilks = lodash.values(definitions).filter(isShotSilk);

const table = new FabricTable();

shotSilks.forEach((shotSilk) => {
  const fabric: Fabric = {
    id: shotSilk.id,
    name: shotSilk.name,
    cost: getDefaultFabricCost(FabricTypeVanilla.Silk),
    unlockLevel: shotSilk.unlockLevel,
    baseFabric: "SilkBicolourPurple",
    fabricType: FabricTypeVanilla.Silk,
    colors: [shotSilk.mainColor.colorCategory],
    tagWeights: tagMapToWeightsList({
      ...getDefaultFabricTags(FabricTypeVanilla.Silk),
      ...shotSilk.tags,
    }),
    material: {
      ...getDefaultOpaqueMaterialProperties(FabricTypeVanilla.Silk),
      color: shotSilk.mainColor.code,
      colors: {
        _SpecularColor: Color(shotSilk.shineColor.code).hexa(),
      },
      floats: {
        _AnisoAngle: 116.0,
        // _SpecularLightStrength: 2,
        // _SpecularTint: 0.5,
        _SpecularLightStrength: 0.8,
        _SpecularTint: 0.1,
        _Smoothness: 0.3,
      },
    },
  };
  table.addFabric(fabric);
});

////

console.log(
  `Creating ${chalk.green(table.getAllFabrics().length)} shot silk fabrics`,
);

const vanillaModJSON: ModLoaderJSON = {
  id: `alsciaucat-shot-silks`,
  name: `Alsciaucat's Shiny Silks`,
  author: "alsciaucat",
  version: "0.1.0",
  description: `A collection of shining silks`,
  banner: "pack-banner.png",
  icon: "icon.png",
  fabrics: table.getOnlyVanillaFabrics(),
};
const stylesExpandedModJSON: ModLoaderJSON = {
  id: `alsciaucat-shot-silks`,
  name: `Alsciaucat's Shiny Silks - Styles Expanded Edition`,
  author: "alsciaucat",
  version: "0.1.0",
  description: `A collection of shining silks. Includes Styles Expanded tags!`,
  banner: "pack-banner.png",
  icon: "icon.png",
  fabrics: table.getAllFabrics(),
};

writeFile(
  `${BUILD_LOCATION}/shot-silks-vanilla.json`,
  JSON.stringify(vanillaModJSON, null, 2),
);
writeFile(
  `${BUILD_LOCATION}/shot-silks-se.json`,
  JSON.stringify(stylesExpandedModJSON, null, 2),
);

const bbcode = new BBCodeTable<Fabric>();
bbcode.setRows(table.getAllFabrics());
bbcode.setColumns([
  { header: "Name", getFromRow: (row: Fabric) => row.name },
  { header: "Cost", getFromRow: (row: Fabric) => row.cost },
  {
    header: "Unlock Level",
    getFromRow: (row: Fabric) => BBCodeTable.formatUnlockLevel(row.unlockLevel),
  },
  {
    header: "Tags",
    getFromRow: (row: Fabric) =>
      row.tagWeights
        .map(({ tag, weight }) => BBCodeTable.formatTag(tag, weight))
        .join(", "),
  },
]);
bbcode.sortRows((a, b) => {
  if (a.unlockLevel !== b.unlockLevel) {
    return a.unlockLevel - b.unlockLevel;
  }
  return a.name < b.name ? -1 : 1;
});
writeFile(`${BUILD_LOCATION}/shot-silks.bbcode`, bbcode.printTable());

const baseArchive = new AdmZip();

const packBannerFilename = `shot-silks/assets/pack-banner.png`;
if (existsSync(packBannerFilename)) {
  baseArchive.addLocalFile(packBannerFilename, "", "pack-banner.png");
} else {
  console.warn(chalk.yellow(`Missing banner for shot silks`));
  baseArchive.addLocalFile(
    "assets/placeholder-pack-banner.png",
    "",
    "pack-banner.png",
  );
}

const packIconFilename = `shot-silks/assets/icon.png`;
if (existsSync(packIconFilename)) {
  baseArchive.addLocalFile(packIconFilename, "", "icon.png");
} else {
  console.warn(chalk.yellow(`Missing icon for shot silks`));
  baseArchive.addLocalFile("assets/placeholder-icon.png", "", "icon.png");
}

const vanillaArchive = new AdmZip(baseArchive.toBuffer());
vanillaArchive.addFile("mod.json", JSON.stringify(vanillaModJSON));
vanillaArchive.writeZip(
  `${BUILD_LOCATION}/alsciaucat-shot-silks-${VERSION}.zip`,
);

const stylesExpandedArchive = new AdmZip(baseArchive.toBuffer());
stylesExpandedArchive.addFile(
  "mod.json",
  JSON.stringify(stylesExpandedModJSON),
);
stylesExpandedArchive.writeZip(
  `${BUILD_LOCATION}/alsciaucat-shot-silks-styles-expanded-${VERSION}.zip`,
);
