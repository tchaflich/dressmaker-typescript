import { Fabric } from "../referenceData/ModLoaderJSON.ts";

const STYLES_EXPANDED_PREFIX = "stylesexpanded.";

export class FabricTable {
  private fabrics: Fabric[] = [];
  public addFabric(fabric: Fabric) {
    this.fabrics.push(fabric);
  }
  public addFabrics(fabrics: Fabric[]) {
    this.fabrics = [...this.fabrics, ...fabrics];
  }
  public sortFabrics(comparator: (a: Fabric, b: Fabric) => number) {
    this.fabrics.sort(comparator);
  }
  public getAllFabrics() {
    return this.fabrics;
  }
  public getOnlyVanillaFabrics() {
    return this.getAllFabrics()
      .filter((fabric) => {
        return !fabric.fabricType.startsWith(STYLES_EXPANDED_PREFIX);
      })
      .map((fabric) => {
        return {
          ...fabric,
          tagWeights: fabric.tagWeights.filter(
            ({ tag }) => !tag.startsWith(STYLES_EXPANDED_PREFIX),
          ),
        };
      });
  }
}
