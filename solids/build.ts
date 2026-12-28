import chalk from "chalk";
import { mkdirSync } from "node:fs";
import { rimrafSync } from "rimraf";

rimrafSync("build/solids");
mkdirSync("build/solids", { recursive: true });

console.log(chalk.bold.blue("Building Solids"));

// const fabricTypes: FabricTypeVanilla[] = [
//   FabricTypeVanilla.Burlap,
//   FabricTypeVanilla.Cotton,
//   FabricTypeVanilla.Linen,
//   FabricTypeVanilla.Wool,
//   FabricTypeVanilla.Silk,
//   FabricTypeVanilla.Velvet,
// ];

// fabricTypes.forEach((fabricType: FabricTypeVanilla, index) => {
//   const fabricTable = new FabricTable();
//   Object.values(colors).forEach((color) => {
//     const name = `${color.name} ${fabricType}`;
//     const id = nameToId(name);

//     const cost = getBaseFabricPrice(fabricType);

//     const fabric: Fabric = {
//       id,
//       name,
//       unlockLevel: index, // todo
//       cost,
//       baseFabric: getDefaultBaseFabric(fabricType),
//       fabricType,
//       colors: [],
//       tagWeights: [],
//       material: {
//         ...getDefaultOpaqueMaterialProperties(fabricType),
//         color: color.code,
//       },
//     };

//     fabricTable.addFabric(fabric);
//   });
//   console.log(fabricTable.getAllFabrics());

//   const modLoaderJSON: ModLoaderJSON = {
//     id: `alsciaucat-solids-${fabricType}`,
//     name: `Alsciaucat's Solid Fabrics - ${fabricType}`,
//     author: "alsciaucat",
//     version: "0.1.0",
//     description: `A collection of solid ${fabricType} fabrics in my color palette.`,
//     banner: "",
//     icon: "",
//     fabrics: fabricTable
//   }
// });
