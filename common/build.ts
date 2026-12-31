import chalk from "chalk";
import { writeFile } from "node:fs/promises";
import { PaletteColor } from "./colorPalette.ts";
import { getAllColors } from "./getAllColors.ts";
import { BBCodeTable } from "./utilityFunctions/BBCodeTable.ts";

console.log(chalk.bold.bgBlue.white("Building Reference Files"));

const allPaletteColors = getAllColors();

const getColorSwatch = (code: string): string => {
  return `[color="${code}"]█[/color]`;
};

const colorPaletteTable = new BBCodeTable<PaletteColor>();
colorPaletteTable.setRows(allPaletteColors);
colorPaletteTable.setColumns([
  {
    header: "Color code",
    getFromRow: (row) =>
      `${getColorSwatch(row.code)} ${row.code.toUpperCase()}`,
  },
  { header: "Name", getFromRow: (row) => row.name },
  { header: "Family", getFromRow: (row) => row.colorCategory },
]);

colorPaletteTable.sortRows((a, b) => {
  return a.name < b.name ? -1 : 1;
});
writeFile("build/colorPalette.bbcode", colorPaletteTable.printTable());

// checks for colors that are very similar

// allPaletteColors.forEach((a, index) => {
//   allPaletteColors.slice(index + 1).forEach((b) => {
//     console.log(a, b);
//   });
// });
