import chalk from "chalk";
import { mkdirSync } from "node:fs";
import { rimrafSync } from "rimraf";
import { colorFabricProperties } from "./colorFabricProperties.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";
import { nameToId } from "../common/utilityFunctions/nameToId.ts";
import { getBaseFabricPrice } from "../common/referenceData/fabricPrice.ts";
import {
  getDefaultBaseFabric,
  getDefaultOpaqueMaterialProperties,
} from "../common/referenceData/fabricDefaultValues.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { getAllColors } from "../common/getAllColors.ts";
import lodash from "lodash";
import { writeFile } from "node:fs/promises";
import AdmZip from "adm-zip";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { FabricTagVanilla } from "../common/referenceData/FabricTag.ts";

const BUILD_LOCATION = "build/solids";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Solids"));

const VERSION = "0.1.0";

const fabricTypes: FabricTypeVanilla[] = [
  FabricTypeVanilla.Burlap,
  FabricTypeVanilla.Cotton,
  FabricTypeVanilla.Linen,
  FabricTypeVanilla.Wool,
  FabricTypeVanilla.Silk,
  FabricTypeVanilla.Velvet,
];

if (colorFabricProperties.length !== getAllColors().length) {
  console.log(chalk.bold.red("Did you forget a color?"));
}

fabricTypes.forEach((fabricType, index) => {
  const table = new FabricTable();
  const defaultFabricTags = getDefaultFabricTags(fabricType);

  colorFabricProperties.forEach(({ color, tags, unlockLevel }) => {
    const id = `${color.id}-${nameToId(fabricType)}`;
    const name = `${color.name} ${fabricType}`;
    const cost = getBaseFabricPrice(fabricType);
    const baseFabric = getDefaultBaseFabric(fabricType);
    const staggeredUnlockLevel = unlockLevel + index;

    const fabric: Fabric = {
      id,
      name,
      cost,
      unlockLevel: staggeredUnlockLevel,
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
    id: `alsciaucat-solids-${fabricType}`,
    name: `Alsciaucat's Solid Fabrics - ${fabricType}`,
    author: "alsciaucat",
    version: "0.1.0",
    description: `A collection of solid ${fabricType} fabrics in my color palette.`,
    banner: "",
    icon: "",
    fabrics: table.getOnlyVanillaFabrics(),
  };

  const MOD_FILE_PREVIEW_LOCATION = `${BUILD_LOCATION}/mod-${nameToId(fabricType)}-${VERSION}.json`;
  const ZIP_FILE_LOCATION = `${BUILD_LOCATION}/alsciaucat-solids-${nameToId(fabricType)}-${VERSION}.zip`;
  const BBCODE_PREVIEW_LOCATION = `${BUILD_LOCATION}/${nameToId(fabricType)}-${VERSION}.bbcode`;

  writeFile(MOD_FILE_PREVIEW_LOCATION, JSON.stringify(vanillaJSON, null, 2));

  const archive = new AdmZip();
  archive.addFile("mod.json", JSON.stringify(vanillaJSON, null, 2));
  // todo: add pack banner and icon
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
