import AdmZip from "adm-zip";
import chalk from "chalk";
import Color from "color";
import lodash from "lodash";
import { existsSync, mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import { colorFabricProperties } from "../common/colorFabricProperties.ts";
import { getDefaultFabricTags } from "../common/referenceData/defaultFabricTags.ts";
import { FabricTagVanilla } from "../common/referenceData/FabricTag.ts";
import {
  Fabric,
  ModLoaderJSON,
} from "../common/referenceData/ModLoaderJSON.ts";
import { BBCodeTable } from "../common/utilityFunctions/BBCodeTable.ts";
import { FabricTable } from "../common/utilityFunctions/FabricTable.ts";
import { nameToId } from "../common/utilityFunctions/nameToId.ts";
import { tagMapToWeightsList } from "../common/utilityFunctions/tagMapToWeightsList.ts";
import {
  SHEER_BASE_FABRIC,
  SHEER_FABRIC_COST,
  SHEER_FABRIC_TYPE,
  SHEER_SHADER,
  SheerType,
} from "./constants.ts";
import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";

const BUILD_LOCATION = "build/sheers";

rimrafSync(BUILD_LOCATION);
mkdirSync(BUILD_LOCATION, { recursive: true });

console.log(chalk.bold.blue("Building Sheers"));

const VERSION = "0.1.0";

// plain sheers

const sheerFabricTypes: SheerType[] = [
  SheerType.Tulle,
  SheerType.Organza,
  SheerType.Chiffon,
  SheerType.Voile,
];

sheerFabricTypes.forEach((sheerFabricType: SheerType, index) => {
  const table = new FabricTable();
  const realFabricType = SHEER_FABRIC_TYPE[sheerFabricType];
  const defaultFabricTags = getDefaultFabricTags(realFabricType);
  const baseFabric = SHEER_BASE_FABRIC[sheerFabricType];

  colorFabricProperties.forEach(
    ({ color, tags, baseUnlockLevel: unlockLevel }) => {
      const id = `${color.id}-${nameToId(sheerFabricType)}`;
      const name = `${color.name} ${sheerFabricType}`;
      const cost = SHEER_FABRIC_COST[sheerFabricType];
      const staggeredUnlockLevel = lodash.clamp(unlockLevel + index + 10, 50);

      const fabric: Fabric = {
        id,
        name,
        cost,
        unlockLevel: staggeredUnlockLevel,
        baseFabric,
        fabricType: realFabricType,
        colors: [color.colorCategory],
        material: {
          shader: SHEER_SHADER,
          color: Color(color.code).alpha(1).hexa(),
          colors: {
            _SpecularColor: Color(color.code).alpha(1).lighten(0.5).hexa(),
          },
          floats: {},
        },
        tagWeights: tagMapToWeightsList({
          [FabricTagVanilla.Simple]: 50,
          [FabricTagVanilla.Sheer]: 100,
          ...defaultFabricTags,
          ...tags,
        }),
      };

      if (sheerFabricType === SheerType.Organza) {
        fabric.material.keywords = [
          "_ANISOTROPIC_ON",
          "_DIFFUSEREDUCESSPECULAR_ON",
          "_ALPHACLIP_ON",
        ];
        fabric.material.color = Color(color.code)
          .alpha(parseInt("52", 16) / 255)
          .hexa();
        fabric.material.floats._SpecularLightStrength = 2.5;
        fabric.material.colors._SpecularColor = Color(color.code).hexa();
      }

      table.addFabric(fabric);
    },
  );

  console.log(
    `Creating ${chalk.green(table.getAllFabrics().length)} sheer fabrics for type ${chalk.green(sheerFabricType)}`,
  );

  if (!lodash.isEqual(table.getOnlyVanillaFabrics(), table.getAllFabrics())) {
    console.log(
      chalk.bold.red(
        "SE properties detected - you need to set up styles extended & vanilla versions",
      ),
    );
  }

  const vanillaJSON: ModLoaderJSON = {
    id: `alsciaucat-sheers-${nameToId(sheerFabricType)}`,
    name: `Alsciaucat's Sheer Fabrics - ${sheerFabricType}`,
    author: "alsciaucat",
    version: "0.1.0",
    description: `A collection of sheer ${sheerFabricType} fabrics in my ${colorFabricProperties.length}-color palette.`,
    banner: "pack-banner.png",
    icon: "icon.png",
    fabrics: table.getOnlyVanillaFabrics(),
  };

  const MOD_FILE_PREVIEW_LOCATION = `${BUILD_LOCATION}/mod-${nameToId(sheerFabricType)}-${VERSION}.json`;
  const ZIP_FILE_LOCATION = `${BUILD_LOCATION}/alsciaucat-sheers-${nameToId(sheerFabricType)}-${VERSION}.zip`;
  const BBCODE_PREVIEW_LOCATION = `${BUILD_LOCATION}/${nameToId(sheerFabricType)}-${VERSION}.bbcode`;

  writeFile(MOD_FILE_PREVIEW_LOCATION, JSON.stringify(vanillaJSON, null, 2));

  const archive = new AdmZip();
  archive.addFile("mod.json", JSON.stringify(vanillaJSON, null, 2));
  archive.addLocalFile(
    `${import.meta.dirname}/assets/icon-${nameToId(sheerFabricType)}.png`,
    "",
    "icon.png",
  );
  archive.addLocalFile(
    `${import.meta.dirname}/assets/banner-${nameToId(sheerFabricType)}.png`,
    "",
    "pack-banner.png",
  );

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

// patterned sheers

const patternedSheers: Array<{
  sheerFabricType?: SheerType;
  fabricType?: FabricTypeVanilla;
  typeName: string;
  baseFabric: string;
  cost: number;
}> = [
  {
    sheerFabricType: SheerType.Chiffon,
    typeName: "Polka",
    baseFabric: "Chiffon White Polka",
    cost: 50,
  },
  {
    sheerFabricType: SheerType.Chiffon,
    baseFabric: "Chiffon Eggshell Floral",
    typeName: "Floral",
    cost: 50,
  },
  {
    sheerFabricType: SheerType.Chiffon,
    baseFabric: "Chiffon Nouveau Laurel Green",
    typeName: "Nouveau",
    cost: 50,
  },
  {
    fabricType: FabricTypeVanilla.Lace,
    typeName: "French",
    baseFabric: "Lace French Beige",
    cost: 30,
  },
];

patternedSheers.forEach(
  ({ sheerFabricType, typeName, baseFabric, cost, fabricType }, index) => {
    const table = new FabricTable();
    const realFabricType = fabricType ?? SHEER_FABRIC_TYPE[sheerFabricType];
    const defaultFabricTags = getDefaultFabricTags(realFabricType);

    colorFabricProperties.forEach(
      ({ color, tags, baseUnlockLevel: unlockLevel }) => {
        const id = `${color.id}-${nameToId(typeName + " " + (sheerFabricType ?? realFabricType))}`;
        const name = `${color.name} ${typeName} ${sheerFabricType ?? realFabricType}`;
        const staggeredUnlockLevel = lodash.clamp(
          unlockLevel + index + 12,
          0,
          50,
        );

        const fabric: Fabric = {
          id,
          name,
          cost,
          unlockLevel: staggeredUnlockLevel,
          baseFabric,
          fabricType: realFabricType,
          colors: [color.colorCategory],
          material: {
            shader: SHEER_SHADER,
            color: Color(color.code).alpha(1).hexa(),
            colors: {
              _SpecularColor: Color(color.code).alpha(1).lighten(0.5).hexa(),
            },
            floats: {},
          },
          tagWeights: tagMapToWeightsList({
            [FabricTagVanilla.Patterned]: 100,
            [FabricTagVanilla.Sheer]: sheerFabricType ? 100 : 50,
            ...defaultFabricTags,
            ...tags,
          }),
        };

        table.addFabric(fabric);
      },
    );

    console.log(
      `Creating ${chalk.green(table.getAllFabrics().length)} sheer fabrics for type ${chalk.green(typeName)} ${chalk.green(sheerFabricType ?? realFabricType)}`,
    );

    if (!lodash.isEqual(table.getOnlyVanillaFabrics(), table.getAllFabrics())) {
      console.log(
        chalk.bold.red(
          "SE properties detected - you need to set up styles extended & vanilla versions",
        ),
      );
    }

    const vanillaJSON: ModLoaderJSON = {
      id: `alsciaucat-sheers-${nameToId(typeName + " " + (sheerFabricType ?? realFabricType))}`,
      name: `Alsciaucat's Sheer Fabrics - ${typeName + " " + (sheerFabricType ?? realFabricType)}`,
      author: "alsciaucat",
      version: "0.1.0",
      description: `A collection of sheer ${typeName} ${sheerFabricType ?? realFabricType} fabrics in my ${colorFabricProperties.length}-color palette.`,
      banner: "pack-banner.png",
      icon: "icon.png",
      fabrics: table.getOnlyVanillaFabrics(),
    };

    const PACK_IDENTIFIER = nameToId(
      typeName + " " + (sheerFabricType ?? realFabricType),
    );
    const MOD_FILE_PREVIEW_LOCATION = `${BUILD_LOCATION}/mod-${PACK_IDENTIFIER}-${VERSION}.json`;
    const ZIP_FILE_LOCATION = `${BUILD_LOCATION}/alsciaucat-sheers-${PACK_IDENTIFIER}-${VERSION}.zip`;
    const BBCODE_PREVIEW_LOCATION = `${BUILD_LOCATION}/${PACK_IDENTIFIER}-${VERSION}.bbcode`;

    writeFile(MOD_FILE_PREVIEW_LOCATION, JSON.stringify(vanillaJSON, null, 2));

    const archive = new AdmZip();
    archive.addFile("mod.json", JSON.stringify(vanillaJSON, null, 2));
    const iconName = `${import.meta.dirname}/assets/icon-${PACK_IDENTIFIER}.png`;
    const bannerName = `${import.meta.dirname}/assets/banner-${PACK_IDENTIFIER}.png`;
    if (existsSync(iconName)) {
      archive.addLocalFile(iconName, "", "icon.png");
    } else {
      console.log(
        chalk.red(`Make sure to add an icon for ${typeName}`),
        iconName,
      );
      archive.addLocalFile(
        `${import.meta.dirname}/assets/icon.png`,
        "",
        "icon.png",
      );
    }

    if (existsSync(bannerName)) {
      archive.addLocalFile(bannerName, "", "pack-banner.png");
    } else {
      console.log(
        chalk.red(`Make sure to add a banner for ${typeName}`),
        bannerName,
      );
      archive.addLocalFile(
        `${import.meta.dirname}/assets/pack-banner.png`,
        "",
        "pack-banner.png",
      );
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
  },
);
