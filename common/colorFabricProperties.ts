import {
  AbyssalBlue,
  AnilinePurple,
  Artichoke,
  Cappuccino,
  CarnationPink,
  Cobalt,
  PaletteColor,
  Cream,
  DarkPine,
  DavyGrey,
  DeepIndigo,
  DustyViolet,
  Garnet,
  GreenTea,
  MurasakiPurple,
  Oatmeal,
  PeachBud,
  PersianRed,
  Pomegranate,
  Pumpkin,
  RainyDay,
  Raisin,
  RootBeer,
  Saffron,
  Sappanwood,
  SeaGlassTeal,
  Shadow,
  Sunlight,
  Terrestrial,
  Verdigris,
  WoadBlue,
  Turmeric,
} from "./colorPalette.ts";
import { TagMap } from "./referenceData/defaultFabricTags.ts";
import { FabricTagVanilla } from "./referenceData/FabricTag.ts";

type SolidColorFabricStuff = {
  color: PaletteColor;
  tags?: TagMap;
  baseUnlockLevel: number;
};

export const colorFabricProperties: SolidColorFabricStuff[] = [
  {
    color: Shadow,
    tags: {
      [FabricTagVanilla.Gothic]: 80,
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Formal]: 25,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 1,
  },
  {
    color: Cream,
    tags: {
      [FabricTagVanilla.Gothic]: 50,
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Playful]: 10,
      [FabricTagVanilla.Professional]: 25,
    },
    baseUnlockLevel: 1,
  },
  {
    color: DavyGrey,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Formal]: 25,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 8,
  },
  {
    color: RainyDay,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Playful]: 10,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 4,
  },

  {
    color: Garnet,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Glamour]: 25,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 3,
  },
  {
    color: PersianRed,
    tags: {
      [FabricTagVanilla.Glamour]: 10,
      [FabricTagVanilla.Playful]: 10,
      [FabricTagVanilla.Risque]: 25,
      [FabricTagVanilla.Romantic]: 10,
    },
    baseUnlockLevel: 2,
  },
  {
    color: CarnationPink,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Cute]: 80,
      [FabricTagVanilla.Romantic]: 50,
      [FabricTagVanilla.Playful]: 50,
    },
    baseUnlockLevel: 5,
  },
  {
    color: PeachBud,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Playful]: 25,
      [FabricTagVanilla.Romantic]: 80,
    },
    baseUnlockLevel: 6,
  },
  {
    color: Sappanwood,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Romantic]: 10,
    },
    baseUnlockLevel: 6,
  },
  {
    color: Pomegranate,
    tags: {
      [FabricTagVanilla.Risque]: 25,
      [FabricTagVanilla.Romantic]: 50,
    },
    baseUnlockLevel: 7,
  },
  {
    color: DustyViolet,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Playful]: 50,
    },
    baseUnlockLevel: 3,
  },
  {
    color: MurasakiPurple,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Gothic]: 10,
    },
    baseUnlockLevel: 2,
  },
  {
    color: Raisin,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
    },
    baseUnlockLevel: 4,
  },
  {
    color: AnilinePurple,
    tags: {
      [FabricTagVanilla.Eclectic]: 10,
      [FabricTagVanilla.Elaborate]: 10,
      [FabricTagVanilla.Glamour]: 80,
    },
    baseUnlockLevel: 0, // IDEAL FUNERAL GARB
  },
  {
    color: AbyssalBlue,
    tags: {
      [FabricTagVanilla.Elegant]: 50,
      [FabricTagVanilla.Gothic]: 25,
      [FabricTagVanilla.Professional]: 80,
    },
    baseUnlockLevel: 1,
  },
  {
    color: DeepIndigo,
    tags: {
      [FabricTagVanilla.Formal]: 25,
    },
    baseUnlockLevel: 2,
  },
  {
    color: Cobalt,
    tags: {
      [FabricTagVanilla.Casual]: 50,
    },
    baseUnlockLevel: 7,
  },
  {
    color: WoadBlue,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Playful]: 10,
    },
    baseUnlockLevel: 5,
  },
  {
    color: Verdigris,
    tags: {
      [FabricTagVanilla.Casual]: 25,
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Playful]: 10,
    },
    baseUnlockLevel: 6,
  },
  {
    color: SeaGlassTeal,
    tags: {
      [FabricTagVanilla.Casual]: 25,
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Playful]: 25,
    },
    baseUnlockLevel: 4,
  },
  {
    color: DarkPine,
    tags: {
      [FabricTagVanilla.Elegant]: 10,
      [FabricTagVanilla.Professional]: 25,
    },
    baseUnlockLevel: 1,
  },
  {
    color: Terrestrial,
    tags: {},
    baseUnlockLevel: 3,
  },
  {
    color: Artichoke,
    tags: {
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Professional]: 25,
    },
    baseUnlockLevel: 4,
  },
  {
    color: GreenTea,
    tags: {
      [FabricTagVanilla.Casual]: 25,
      [FabricTagVanilla.Cute]: 25,
    },
    baseUnlockLevel: 5,
  },
  {
    color: Saffron,
    tags: {
      [FabricTagVanilla.Cute]: 50,
      [FabricTagVanilla.Eclectic]: 10,
    },
    baseUnlockLevel: 7,
  },
  {
    color: Turmeric,
    tags: {
      [FabricTagVanilla.Playful]: 20,
    },
    baseUnlockLevel: 2,
  },
  {
    color: Pumpkin,
    tags: {
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Eclectic]: 10,
    },
    baseUnlockLevel: 8,
  },
  {
    color: Sunlight,
    tags: {
      [FabricTagVanilla.Casual]: 50,
      [FabricTagVanilla.Cute]: 25,
      [FabricTagVanilla.Playful]: 25,
    },
    baseUnlockLevel: 4,
  },
  {
    color: RootBeer,
    tags: {
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Professional]: 25,
    },
    baseUnlockLevel: 8,
  },
  {
    color: Cappuccino,
    tags: {
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 5,
  },
  {
    color: Oatmeal,
    tags: {
      [FabricTagVanilla.Casual]: 25,
      [FabricTagVanilla.Formal]: 10,
      [FabricTagVanilla.Professional]: 50,
    },
    baseUnlockLevel: 2,
  },
];
