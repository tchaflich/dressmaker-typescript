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
  [FabricTypeVanilla.Sequin]: "Sequins Pearl",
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
    color: "#ffffff",
  },
  [FabricTypeVanilla.Wool]: {
    shader: "$defaultFabricShader",
    floats: {
      _NormalStrength: 0.5,
      _ReflectionStrength: 0.05,
      _Smoothness: 0.05,
    },
    color: "#ffffff",
  },
  [FabricTypeVanilla.Velvet]: {
    shader: "$defaultFabricShader",
    color: "#ffffff",
    keywords: [
      "_ALBEDOOPACITY_ON",
      "_ANISOTROPIC_ON",
      "_DIFFUSEREDUCESSPECULAR_OFF",
    ],
  },
  [FabricTypeVanilla.Lace]: {
    shader: "$defaultFabricShader",
    color: "#ffffff",
    floats: {
      _Smoothness: 0.35,
    },
    colors: {
      _SpecularColor: "#ffffff",
    },
  },
  [FabricTypeVanilla.Sequin]: {
    shader: "$defaultFabricShader",
    color: "#ffffffff",
    colors: {
      _SpecularColor: "#ffffffff",
    },
    floats: {
      _ReflectionStrength: 1,
      _DetailNormalStrength: 1,
      _Smoothness: 1,
    },
  },
};

export const getDefaultOpaqueMaterialProperties = (fabricType: FabricType) => {
  return (
    DEFAULT_OPAQUE_MATERIAL_PROPERTIES[fabricType] ?? {
      shader: "$defaultFabricShader",
      color: "#ffffff",
    }
  );
};
