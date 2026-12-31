import AdmZip from "adm-zip";
import chalk from "chalk";
import Color from "color";
import lodash from "lodash";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import { getAllColors } from "../common/getAllColors.ts";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";
import {
  getDefaultBaseFabric,
  getDefaultOpaqueMaterialProperties,
} from "../common/referenceData/fabricDefaultValues.ts";
import { getDefaultFabricCost } from "../common/referenceData/fabricPrice.ts";
import { FabricTagVanilla } from "../common/referenceData/FabricTag.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { nameToId } from "../common/utilityFunctions/nameToId.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import { colorFabricProperties } from "../common/colorFabricProperties.ts";

const BUILD_LOCATION = "build/solids";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Solids"));

const VERSION = "0.1.0";

const fabricTypes: FabricTypeVanilla[] = [
  FabricTypeVanilla.Burlap,
  FabricTypeVanilla.Cotton,
  FabricTypeVanilla.Lace,
  FabricTypeVanilla.Linen,
  FabricTypeVanilla.Sequin,
  FabricTypeVanilla.Silk,
  FabricTypeVanilla.Velvet,
  FabricTypeVanilla.Wool,
];

const FABRIC_TYPE_UNLOCK_LEVEL_ADJUSTMENT: Record<FabricTypeVanilla, number> = {
  [FabricTypeVanilla.Burlap]: -1,
  [FabricTypeVanilla.Cotton]: -1,
  [FabricTypeVanilla.Linen]: 0,
  [FabricTypeVanilla.Silk]: 1,
  [FabricTypeVanilla.Velvet]: 1,
  [FabricTypeVanilla.Wool]: 0,
  [FabricTypeVanilla.Lace]: 5,
  [FabricTypeVanilla.Sequin]: 6,
};

if (colorFabricProperties.length !== getAllColors().length) {
  console.log(chalk.bold.red("Did you forget a color?"));
}

fabricTypes.forEach((fabricType) => {
  const table = new FabricTable();
  const defaultFabricTags = getDefaultFabricTags(fabricType);

  colorFabricProperties.forEach(({ color, tags, baseUnlockLevel }) => {
    const id = `${color.id}-${nameToId(fabricType)}`;
    const name = `${color.name} ${fabricType}`;
    const cost = getDefaultFabricCost(fabricType);
    const baseFabric = getDefaultBaseFabric(fabricType);
    const unlockLevel = lodash.clamp(
      baseUnlockLevel + FABRIC_TYPE_UNLOCK_LEVEL_ADJUSTMENT[fabricType],
      0,
      50,
    );

    const fabric: Fabric = {
      id,
      name,
      cost,
      unlockLevel,
      baseFabric,
      fabricType,
      colors: [color.colorCategory],
      material: {
        ...getDefaultOpaqueMaterialProperties(fabricType),
        color: color.code,
      },
      tagWeights: tagMapToWeightsList({
        [FabricTagVanilla.Simple]: 80,
        ...defaultFabricTags,
        ...tags,
      }),
    };

    if (fabricType === FabricTypeVanilla.Burlap) {
      fabric.texture = "burlap-bleached.png";
      fabric.material.mainTextureScale = [1.5, 1.5];
    } else if (fabricType === FabricTypeVanilla.Lace) {
      fabric.material.colors._SpecularColor = Color(color.code)
        .lighten(0.1)
        .hex();
      fabric.material.floats._Smoothness =
        0.1 + Color(color.code).luminosity() * 0.25;
    } else if (fabricType === FabricTypeVanilla.Sequin) {
      fabric.material.color = Color(color.code).darken(0.0).alpha(1).hexa();
      fabric.material.colors._SpecularColor = Color(color.code)
        .lighten(0.7)
        .alpha(1)
        .hexa();
    }

    table.addFabric(fabric);
  });

  console.log(
    `Creating ${chalk.green(table.getAllFabrics().length)} solid fabrics for type ${chalk.green(fabricType)}`,
  );

  if (!lodash.isEqual(table.getOnlyVanillaFabrics(), table.getAllFabrics())) {
    console.log(
      chalk.bold.red(
        "SE properties detected - you need to set up styles extended & vanilla versions",
      ),
    );
  }

  const vanillaJSON: ModLoaderJSON = {
    id: `alsciaucat-solids-${nameToId(fabricType)}`,
    name: `Alsciaucat's Solid Fabrics - ${fabricType}`,
    author: "alsciaucat",
    version: "0.1.0",
    description: `A collection of solid ${fabricType} fabrics in my ${colorFabricProperties.length}-color palette.`,
    banner: "pack-banner.png",
    icon: "icon.png",
    fabrics: table.getOnlyVanillaFabrics(),
  };

  const MOD_FILE_PREVIEW_LOCATION = `${BUILD_LOCATION}/mod-${nameToId(fabricType)}-${VERSION}.json`;
  const ZIP_FILE_LOCATION = `${BUILD_LOCATION}/alsciaucat-solids-${nameToId(fabricType)}-${VERSION}.zip`;
  const BBCODE_PREVIEW_LOCATION = `${BUILD_LOCATION}/${nameToId(fabricType)}-${VERSION}.bbcode`;

  writeFile(MOD_FILE_PREVIEW_LOCATION, JSON.stringify(vanillaJSON, null, 2));

  const archive = new AdmZip();
  archive.addFile("mod.json", JSON.stringify(vanillaJSON, null, 2));
  archive.addLocalFile(
    `${import.meta.dirname}/assets/banner-${nameToId(fabricType)}.png`,
    "",
    "pack-banner.png",
  );
  archive.addLocalFile(
    `${import.meta.dirname}/assets/icon-${nameToId(fabricType)}.png`,
    "",
    "icon.png",
  );
  if (fabricType === FabricTypeVanilla.Burlap) {
    archive.addLocalFile(`${import.meta.dirname}/assets/burlap-bleached.png`);
  }

  archive.writeZip(ZIP_FILE_LOCATION);

  const bbcode = new BBCodeTable<Fabric>();
  bbcode.setRows(table.getOnlyVanillaFabrics());
  bbcode.setColumns([
    { header: "Name", getFromRow: (row: Fabric) => row.name },
    { header: "Cost", getFromRow: (row: Fabric) => row.cost },
    {
      header: "Unlock Level",
      getFromRow: (row: Fabric) =>
        BBCodeTable.formatUnlockLevel(row.unlockLevel),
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
  writeFile(BBCODE_PREVIEW_LOCATION, bbcode.printTable());
});

console.log(chalk.green("Done!"));
