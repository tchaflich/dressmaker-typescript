import { FabricTag } from "../referenceData/FabricTag.ts";

export type TagMap = Partial<Record<FabricTag, number>>;
export type TagWeightsItem = {
  tag: FabricTag;
  weight: number;
};

const STYLES_EXPANDED_PREFIX = "stylesexpanded.";
const compareSection = (a: TagWeightsItem, b: TagWeightsItem): number => {
  if (
    a.tag.startsWith(STYLES_EXPANDED_PREFIX) &&
    !b.tag.startsWith(STYLES_EXPANDED_PREFIX)
  ) {
    return 1;
  }
  if (
    b.tag.startsWith(STYLES_EXPANDED_PREFIX) &&
    !a.tag.startsWith(STYLES_EXPANDED_PREFIX)
  ) {
    return -1;
  }
  return 0;
};

export const tagMapToWeightsList = (tagMap: TagMap): TagWeightsItem[] => {
  const tagWeightsList: TagWeightsItem[] = [];
  for (const key in tagMap) {
    const tag = key as FabricTag;
    if (tagMap[tag]) {
      tagWeightsList.push({ tag: tag, weight: tagMap[tag] });
    }
  }

  // return ordered first by section (vanilla/SE), then alphabetically
  return tagWeightsList.sort((a, b) => {
    const sectionVerdict = compareSection(a, b);
    if (sectionVerdict) {
      return sectionVerdict;
    }
    return a.tag.localeCompare(b.tag);
  });
};
