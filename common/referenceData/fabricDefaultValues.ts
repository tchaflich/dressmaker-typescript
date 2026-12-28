import {
  FabricType,
  FabricTypeVanilla,
  FabricTypeStylesExpanded,
} from "./FabricType.ts";
import { FabricMaterialProperties } from "./ModLoaderJSON.ts";

/**
 * The default fabric to use for texture mapping
 * - typically white or as light as possible
 * - always as patternless as possible
 * @see BepInEx/config/DressmakerMods/fabric-reference.json
 */
const DEFAULT_BASE_FABRICS: Record<FabricType, string> = {
  [FabricTypeVanilla.Burlap]: "Burlap",
  [FabricTypeVanilla.Cotton]: "CottonWhite",
  [FabricTypeVanilla.Lace]: "LaceSnowPetal",
  [FabricTypeVanilla.Linen]: "LinenEggshell",
  [FabricTypeVanilla.Sequin]: "Sequin Joan d'Arc",
  [FabricTypeVanilla.Silk]: "SilkSnowdropWhite",
  [FabricTypeVanilla.Velvet]: "VelvetIvory",
  [FabricTypeVanilla.Wool]: "WhiteWool",
  [FabricTypeStylesExpanded.Metal]: "",
  [FabricTypeStylesExpanded.Leather]: "",
  [FabricTypeStylesExpanded.Fur]: "",
  [FabricTypeStylesExpanded.Synthetic]: "",
  [FabricTypeStylesExpanded.Mesh]: "",
  [FabricTypeStylesExpanded.Sheer]: "",
  [FabricTypeStylesExpanded.Knit]: "",
  [FabricTypeStylesExpanded.Denim]: "",
};

/**
 * @param fabricType
 * @returns The default fabric to use for the `baseFabric` field
 */
export const getDefaultBaseFabric = (fabricType: FabricType) => {
  return DEFAULT_BASE_FABRICS[fabricType] ?? undefined;
};

const DEFAULT_OPAQUE_MATERIAL_PROPERTIES: Partial<
  Record<FabricType, FabricMaterialProperties>
> = {
  [FabricTypeVanilla.Cotton]: {
    shader: "$defaultFabricShader",
    floats: {
      _NormalStrength: 0.5,
      _ReflectionStrength: 0.05,
      _Smoothness: 0.05,
    },
    mainTextureScale: [12.0, 12.0],
    color: "#ffffff",
  },
  [FabricTypeVanilla.Wool]: {
    shader: "$defaultFabricShader",
    floats: {
      _NormalStrength: 0.5,
      _ReflectionStrength: 0.05,
      _Smoothness: 0.05,
    },
    mainTextureScale: [12.0, 12.0],
    color: "#ffffff",
  },
};

export const getDefaultOpaqueMaterialProperties = (fabricType: FabricType) => {
  return (
    DEFAULT_OPAQUE_MATERIAL_PROPERTIES[fabricType] ?? {
      shader: "$defaultFabricShader",
      mainTextureScale: [12.0, 12.0],
      color: "#ffffff",
    }
  );
};
