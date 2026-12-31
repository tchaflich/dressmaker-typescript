import { FabricTypeVanilla } from "./FabricType.ts";

/**
 * When you see a fabric in-game, you expect it to cost about this much at base (per meter)
 * The mode or median of the base game fabrics, basically
 * @min 0
 */
export const BASE_FABRIC_PRICE: Record<FabricTypeVanilla, number> = {
  [FabricTypeVanilla.Burlap]: 0,
  [FabricTypeVanilla.Cotton]: 10,
  [FabricTypeVanilla.Lace]: 30,
  [FabricTypeVanilla.Linen]: 20,
  [FabricTypeVanilla.Sequin]: 45,
  [FabricTypeVanilla.Silk]: 50,
  [FabricTypeVanilla.Velvet]: 70,
  [FabricTypeVanilla.Wool]: 30,
};

export const getDefaultFabricCost = (fabricType: FabricTypeVanilla) => {
  return BASE_FABRIC_PRICE[fabricType];
};
