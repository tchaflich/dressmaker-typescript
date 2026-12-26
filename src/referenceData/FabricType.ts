export enum FabricTypeVanilla {
  Burlap = "Burlap",
  Cotton = "Cotton",
  Lace = "Lace",
  Linen = "Linen",
  Sequin = "Sequin",
  Silk = "Silk",
  Velvet = "Velvet",
  Wool = "Wool",
}

export enum FabricTypeStylesExpanded {
  Metal = "stylesexpanded.Metal", // for metal, chainmail
  Leather = "stylesexpanded.Leather", // for leather, suede, faux leather
  Fur = "stylesexpanded.Fur", // for fur, faux fur
  Synthetic = "stylesexpanded.Synthetic", // for plastics and synthetic fibers
  Mesh = "stylesexpanded.Mesh", // for fishnet, meshes
  Sheer = "stylesexpanded.Sheer", // for anything with transparency
  Knit = "stylesexpanded.Knit", // for knitted and crocheted materials
  Denim = "stylesexpanded.Denim", // for denim weave, does not include base game denims
}

export type FabricType = FabricTypeVanilla | FabricTypeStylesExpanded;
