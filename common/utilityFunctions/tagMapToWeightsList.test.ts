import { tagMapToWeightsList } from "./tagMapToWeightsList.ts";
import {
  FabricTagStylesExpanded,
  FabricTagVanilla,
} from "../referenceData/FabricTag.ts";

describe("tagMapToWeightsList.ts", () => {
  test("empty map => empty list", () => {
    expect(tagMapToWeightsList({})).toEqual([]);
  });
  test("converts a tag map to a tag weight list", () => {
    expect(
      tagMapToWeightsList({
        [FabricTagVanilla.Casual]: 30,
        [FabricTagVanilla.Cute]: 10,
        [FabricTagStylesExpanded.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Casual", weight: 30 },
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
  test("returns tags sorted: vanilla alphabetical, styles expanded alphabetical", () => {
    expect(
      tagMapToWeightsList({
        [FabricTagStylesExpanded.African]: 10,
        [FabricTagVanilla.Casual]: 10,
      }),
    ).toEqual([
      { tag: "Casual", weight: 10 },
      { tag: "stylesexpanded.African", weight: 10 },
    ]);

    expect(
      tagMapToWeightsList({
        [FabricTagVanilla.Eveningwear]: 10,
        [FabricTagVanilla.Casual]: 10,
      }),
    ).toEqual([
      { tag: "Casual", weight: 10 },
      { tag: "Eveningwear", weight: 10 },
    ]);

    expect(
      tagMapToWeightsList({
        [FabricTagVanilla.Uncomfortable]: 1,
        [FabricTagVanilla.Casual]: 1,
        [FabricTagVanilla.Cute]: 1,
        [FabricTagStylesExpanded.Butch]: 1,
        [FabricTagVanilla.Cool]: 1,
        [FabricTagStylesExpanded.Futuristic]: 1,
        [FabricTagStylesExpanded.Autumn]: 1,
      }),
    ).toEqual([
      { tag: "Casual", weight: 1 },
      { tag: "Cool", weight: 1 },
      { tag: "Cute", weight: 1 },
      { tag: "Uncomfortable", weight: 1 },
      { tag: "stylesexpanded.Autumn", weight: 1 },
      { tag: "stylesexpanded.Butch", weight: 1 },
      { tag: "stylesexpanded.Futuristic", weight: 1 },
    ]);
  });
  test("if weight is 0, omits tag", () => {
    expect(
      tagMapToWeightsList({
        [FabricTagVanilla.Casual]: 0,
        [FabricTagVanilla.Cute]: 10,
        [FabricTagStylesExpanded.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
  test("if weight is negative, keeps tag?? figure this out tbh", () => {
    expect(
      tagMapToWeightsList({
        [FabricTagVanilla.Casual]: -10,
        [FabricTagVanilla.Cute]: 10,
        [FabricTagStylesExpanded.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Casual", weight: -10 },
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
});
