import { FabricColor } from "./FabricColor.ts";
import { FabricTag } from "./FabricTag.ts";
import { FabricType } from "./FabricType.ts";

export type TagWeightsItem = {
  /**
   * @example "Casual"
   * @example "stylesexpanded.Punk"
   */
  tag: FabricTag;

  /**
   * In-game weight - cannot be negative
   * Vanilla typically uses 10, 25, 50, 80, 100
   * @example 10
   */
  weight: number;
};

export type FabricMaterialProperties = {
  /**
   * @example "$defaultFabricShader"
   * @default "$defaultFabricShader"
   */
  shader: string;

  /**
   * mysterious things live in here
   */
  floats?: Record<string, unknown>;

  /**
   * it is a mystery. to me.
   */
  colors?: Record<string, unknown>;

  mainTextureScale?: [number, number];
  color: string;

  /**
   * "keywords": [
          "_ALBEDOOPACITY_ON",
          "_ANISOTROPIC_ON",
          "_DIFFUSEREDUCESSPECULAR_OFF"
        ]
   */
  keywords?: string[];
};

/**
 * @link https://threadbox.cc/modloader/index.php/Mod_Loader/Reference/Fabric_fields
 */
export type Fabric = {
  /**
   * Unique identifier for a fabric
   * @example catspaw-print-cotton
   */
  id: string;

  /**
   * Human-readable name for a fabric
   * @example Kitty Paw-print Cotton
   */
  name: string;

  /**
   * How many orange circles
   * @example 10
   */
  cost: number;

  /**
   * Emporium unlock level
   * @min 0
   * @max 50
   * @example 2
   */
  unlockLevel: number;

  /**
   * PNG image for texture
   * @example kitty-print-cotton.png
   */
  texture?: string;

  /**
   * Fabric code from the base game to base properties on
   * @example WhiteWool
   * @example CottonWhite
   */
  baseFabric: string;

  /**
   * What it is
   * @example Cotton
   * @example stylesexpanded.Leather
   */
  fabricType: FabricType;

  /**
   * In-game color tags
   * One is typical but multiple are permitted
   * @example ["Black"],
   * @example ["Red", "Blue"]
   */
  colors: FabricColor[];

  tagWeights: TagWeightsItem[];
  material: FabricMaterialProperties;
};

/**
 * @link https://threadbox.cc/modloader/index.php/Mod_Loader/Accessories
 * @todo
 */
export type Accessory = {
  id: string;
};

/**
 * Overall format of the modloader JSON
 */
export type ModLoaderJSON = {
  /**
   * Unique identifier of the mod
   * @example my-fabric-mod
   */
  id: string;

  /**
   * Human-visible name of the mod
   * @example "My Fabric Mod"
   */
  name: string;

  /**
   * Who wrote this?
   * @example "my-username"
   */
  author: string;

  /**
   * Semantic version
   * @example 1.0.1
   */
  version: string; // 1.0.0

  /**
   * Human-visible description of the mod
   * @example A mod made by me!
   */
  description: string;

  /**
   * @example pack-banner.png
   */
  banner: string;

  /**
   * @example icon.png
   */
  icon: string;

  fabrics: Array<Fabric>;
};
