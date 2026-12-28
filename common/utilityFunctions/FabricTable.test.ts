import { Cream, Shadow } from "../colorPalette.ts";
import { FabricColor } from "../referenceData/FabricColor.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../referenceData/FabricTag.ts";
import {
  FabricTypeStylesExpanded,
  FabricTypeVanilla,
} from "../referenceData/FabricType.ts";
import { Fabric } from "../referenceData/ModLoaderJSON.ts";
import { FabricTable } from "./FabricTable.ts";

const TEST_FABRIC_CREAM_COTTON: Fabric = {
  id: "cream-cotton",
  name: "Cream Cotton",
  fabricType: FabricTypeVanilla.Cotton,
  cost: 10,
  unlockLevel: 1,
  texture: "",
  baseFabric: "CottonWhite",
  colors: [FabricColor.White],
  tagWeights: [
    { tag: FabricTagVanilla.Casual, weight: 10 },
    { tag: FabricTagStylesExpanded.Fantasy, weight: 100 },
  ],
  material: {
    shader: "$defaultFabricShader",
    color: Cream.code,
  },
};

const TEST_FABRIC_CREAM_LINEN: Fabric = {
  id: "cream-linen",
  name: "Cream Linen",
  fabricType: FabricTypeVanilla.Linen,
  cost: 10,
  unlockLevel: 1,
  texture: "",
  baseFabric: "LinenEggshell",
  colors: [FabricColor.White],
  tagWeights: [],
  material: {
    shader: "$defaultFabricShader",
    color: Cream.code,
  },
};

const TEST_FABRIC_SHADOW_LEATHER: Fabric = {
  id: "shadow-leather",
  name: "Shadow Leather",
  cost: 50,
  unlockLevel: 10,
  fabricType: FabricTypeStylesExpanded.Leather,
  colors: [FabricColor.Black],
  tagWeights: [],
  material: {
    shader: "$defaultFabricShader",
    color: Shadow.code,
  },
  baseFabric: "",
};

const TEST_FABRIC_SHADOW_LACE: Fabric = {
  id: "shadow-lace",
  name: "Shadow Lace",
  fabricType: FabricTypeVanilla.Lace,
  cost: 45,
  unlockLevel: 45,
  baseFabric: "",
  colors: [],
  tagWeights: [],
  material: {
    shader: "$defaultFabricShader",
    color: Shadow.code,
  },
};

describe("FabricTable", () => {
  test("newly created table has no fabrics", () => {
    const fabricTable = new FabricTable();
    expect(fabricTable.getAllFabrics()).toEqual([]);
  });
  test("can have fabric added to it sequentially", () => {
    const fabricTable = new FabricTable();
    fabricTable.addFabric(TEST_FABRIC_CREAM_COTTON);
    expect(fabricTable.getAllFabrics()).toEqual([TEST_FABRIC_CREAM_COTTON]);
    fabricTable.addFabric(TEST_FABRIC_CREAM_LINEN);
    expect(fabricTable.getAllFabrics()).toEqual([
      TEST_FABRIC_CREAM_COTTON,
      TEST_FABRIC_CREAM_LINEN,
    ]);
    fabricTable.addFabrics([
      TEST_FABRIC_SHADOW_LEATHER,
      TEST_FABRIC_SHADOW_LACE,
    ]);
    expect(fabricTable.getAllFabrics()).toEqual([
      TEST_FABRIC_CREAM_COTTON,
      TEST_FABRIC_CREAM_LINEN,
      TEST_FABRIC_SHADOW_LEATHER,
      TEST_FABRIC_SHADOW_LACE,
    ]);
  });
  test("can get only the vanilla compatible fabrics & tags", () => {
    const fabricTable = new FabricTable();
    fabricTable.addFabrics([
      TEST_FABRIC_CREAM_COTTON,
      TEST_FABRIC_CREAM_LINEN,
      TEST_FABRIC_SHADOW_LACE,
      TEST_FABRIC_SHADOW_LEATHER,
    ]);
    expect(fabricTable.getOnlyVanillaFabrics()).toEqual([
      {
        // SE tags removed
        ...TEST_FABRIC_CREAM_COTTON,
        tagWeights: [{ tag: FabricTagVanilla.Casual, weight: 10 }],
      },
      TEST_FABRIC_CREAM_LINEN,
      TEST_FABRIC_SHADOW_LACE,
      // SE material gone entirely
    ]);
  });
  test("sorting fabric table affects order of retrieved rows", () => {
    const table = new FabricTable();
    table.addFabrics([
      TEST_FABRIC_CREAM_COTTON,
      TEST_FABRIC_CREAM_LINEN,
      TEST_FABRIC_SHADOW_LACE,
      TEST_FABRIC_SHADOW_LEATHER,
    ]);
    const newFabricOrder = [
      TEST_FABRIC_SHADOW_LACE,
      TEST_FABRIC_CREAM_COTTON,
      TEST_FABRIC_SHADOW_LEATHER,
      TEST_FABRIC_CREAM_LINEN,
    ];
    table.sortFabrics((a, b) => {
      return newFabricOrder.indexOf(a) - newFabricOrder.indexOf(b);
    });
    expect(table.getAllFabrics()).toEqual(newFabricOrder);
  });
});
