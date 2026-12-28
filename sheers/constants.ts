import { FabricTypeVanilla } from "../common/referenceData/FabricType.ts";

export enum SheerType {
  Voile = "Voile",
  Tulle = "Tulle",
  Chiffon = "Chiffon",
  Organza = "Organza",
}

export const SHEER_SHADER = "MannequinFabricTransparent";

export const SHEER_FABRIC_TYPE: Record<SheerType, FabricTypeVanilla> = {
  [SheerType.Chiffon]: FabricTypeVanilla.Silk,
  [SheerType.Voile]: FabricTypeVanilla.Cotton,
  [SheerType.Tulle]: FabricTypeVanilla.Silk,
  [SheerType.Organza]: FabricTypeVanilla.Silk,
};

export const SHEER_BASE_FABRIC: Record<SheerType, string> = {
  [SheerType.Voile]: "Voile Arctic",
  [SheerType.Tulle]: "Tulle Diamond White",
  [SheerType.Chiffon]: "Chiffon Ivory",
  [SheerType.Organza]: "Organza Ivory",
};

export const SHEER_FABRIC_COST: Record<SheerType, number> = {
  [SheerType.Voile]: 35,
  [SheerType.Tulle]: 40,
  [SheerType.Chiffon]: 50,
  [SheerType.Organza]: 65,
};

// alpha [0-255]
// export const SHEER_DEFAULT_OPACITY: Record<SheerType, number> = {
//   [SheerType.Organza]: parseInt('52', 16),
// }
