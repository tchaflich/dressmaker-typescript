import { TagMap } from "../referenceData/defaultFabricTags.ts";
import { FabricTag } from "../referenceData/FabricTag.ts";
import { TagWeightsItem } from "../referenceData/ModLoaderJSON.ts";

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

/**
 * Converts a javascript tag-weight object to a list of tags compatible with modloader JSON
 * List is returned sorted based on the tag - vanilla tags first, then SE, alphabetically within the section
 * @example { "Goth": 10 } => [{ tag: "Goth", weight: 10 }]
 * @example { "Cute": 20, "Casual": 30 } => [{ tag: "Casual", weight: 30}, { tag: "Cute", weight: 20}]
 */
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
