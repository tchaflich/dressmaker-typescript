import chalk from "chalk";
import { mkdirSync } from "node:fs";
import { rimrafSync } from "rimraf";

rimrafSync("build/plaids");
mkdirSync("build/plaids", { recursive: true });

console.log(chalk.bold.blue("Building Plaids"));
