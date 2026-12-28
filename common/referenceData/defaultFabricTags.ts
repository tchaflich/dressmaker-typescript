import { FabricTag, FabricTagVanilla } from "./FabricTag.ts";
import {
  FabricType,
  FabricTypeStylesExpanded,
  FabricTypeVanilla,
} from "./FabricType.ts";

export type TagMap = Partial<Record<FabricTag, number>>;

/**
 * Based on scrolling through vanilla fabrics and looking at commonalities
 */
const DEFAULT_FABRIC_TAGS: Record<FabricType, TagMap> = {
  [FabricTypeVanilla.Burlap]: {
    [FabricTagVanilla.Uncomfortable]: 50,
    [FabricTagVanilla.Patterned]: 10,
  },
  [FabricTypeVanilla.Cotton]: {
    [FabricTagVanilla.Cool]: 50,
    [FabricTagVanilla.Casual]: 50,
    [FabricTagVanilla.Daywear]: 50,
  },
  [FabricTypeVanilla.Lace]: {
    [FabricTagVanilla.Patterned]: 100,
    [FabricTagVanilla.Gothic]: 80,
    [FabricTagVanilla.Elegant]: 50,
    [FabricTagVanilla.Eveningwear]: 50,
    [FabricTagVanilla.Formal]: 50,
    [FabricTagVanilla.Elaborate]: 50,
  },
  [FabricTypeVanilla.Linen]: {
    [FabricTagVanilla.Cool]: 50,
    [FabricTagVanilla.Casual]: 50,
    [FabricTagVanilla.Daywear]: 50,
    [FabricTagVanilla.Simple]: 50,
    [FabricTagVanilla.Workwear]: 50,
  },
  [FabricTypeVanilla.Sequin]: {
    [FabricTagVanilla.Eveningwear]: 50,
    [FabricTagVanilla.Glamour]: 50,
    [FabricTagVanilla.Elaborate]: 50,
    [FabricTagVanilla.Shimmering]: 100,
  },
  [FabricTypeVanilla.Silk]: {
    [FabricTagVanilla.Elegant]: 50,
    [FabricTagVanilla.Eveningwear]: 50,
    [FabricTagVanilla.Formal]: 50,
    [FabricTagVanilla.Cool]: 25,
  },
  [FabricTypeVanilla.Velvet]: {
    [FabricTagVanilla.Elegant]: 50,
    [FabricTagVanilla.Eveningwear]: 50,
    [FabricTagVanilla.Formal]: 50,
    [FabricTagVanilla.Glamour]: 50,
    [FabricTagVanilla.Warm]: 25,
  },
  [FabricTypeVanilla.Wool]: {
    [FabricTagVanilla.Warm]: 50,
    [FabricTagVanilla.Professional]: 50,
  },
  [FabricTypeStylesExpanded.Metal]: {
    [FabricTagVanilla.Uncomfortable]: 50,
  },
  [FabricTypeStylesExpanded.Leather]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Fur]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Synthetic]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Mesh]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Sheer]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Knit]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
  [FabricTypeStylesExpanded.Denim]: {
    [FabricTagVanilla.Uncomfortable]: 0,
  },
};

export const getDefaultFabricTags = (fabricType: FabricType) => {
  return {
    ...DEFAULT_FABRIC_TAGS[fabricType],
  };
};
