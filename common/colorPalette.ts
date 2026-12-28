import { FabricColor } from "./referenceData/FabricColor.ts";

/**
 * Style Guide
 *
 * Color names
 * - don't name the same as vanilla fabric names
 * - avoid names that other popular creators use, if possible
 * - grey is spelled with an E
 * - don't be too modern or use pop culture references
 * - names based on real places (Paris Green, Persian Red) are strongly discouraged
 * - names based on real people (Scheele's Green) are ok but on thin ice
 *
 * Color choices
 * - aniline & semi-modern dye colors are OK
 * - don't pick something that's visually indistinct from vanilla
 * - colors should be obviously different from one another as well
 * - avoid the exact same colors as other popular creators, if possible
 *
 * Color families
 * - Balance bright and moody colors
 * - Don't load too many colors into one family
 * - For cyan & teal, use GB values to determine which color tag it gets
 * - if you can't tell what family a color belongs to, use the hex code to judge
 */

/**
 * A single color and its associated properties.
 */
export type Color = {
  /**
   * Must be unique amongst colors
   * DO NOT CHANGE ONCE MODS ARE UP - it will break the fabrics!
   * The code and name may change, but the ID is the constant
   * Don't show this to any humans
   */
  id: string;

  /**
   * Six-digit hex preferred, eight accepted
   * @example #c0ffee
   * @example #deadbeef
   */
  code: string;

  /**
   * @example "Yellow"
   * @example FabricColor.Yellow
   */
  colorCategory: FabricColor;

  /**
   * @example Sunflower
   * @example Persian Red
   * @link https://colornamer.robertcooper.me/
   * @link https://colorkit.co/color-name-finder/
   * @link https://dressmaker-tools.com/fabrics/
   */
  name: string;
};

// black, white, and grey

export const Shadow: Color = {
  code: "#141618",
  colorCategory: FabricColor.Black,
  name: "Shadow",
  id: "shadow",
};

export const DavyGrey: Color = {
  code: "#4F5459",
  name: "Davy's Grey",
  colorCategory: FabricColor.Grey,
  id: "davys-grey",
};

export const RainyDay: Color = {
  code: "#576f84",
  colorCategory: FabricColor.Grey,
  name: "Rainy Day",
  id: "rainy-day",
};

export const Cream: Color = {
  code: "#e6e5d0",
  colorCategory: FabricColor.White,
  name: "Cream",
  id: "cream",
};

// red & pink

export const Garnet: Color = {
  code: "#4A0404",
  colorCategory: FabricColor.Red,
  name: "Garnet",
  id: "garnet",
};

export const PersianRed: Color = {
  code: "#cc3131",
  colorCategory: FabricColor.Red,
  name: "Persian Red", // colorKit
  id: "persian-red",
};

export const CarnationPink: Color = {
  code: "#FFACC2",
  name: "Carnation", // wikipedia
  colorCategory: FabricColor.Pink,
  id: "carnation-pink",
};

export const PeachBud: Color = {
  code: "#fdb2ab",
  name: "Peach Bud", // colorKit
  colorCategory: FabricColor.Pink,
  id: "peach-bud",
};

export const Sappanwood: Color = {
  code: "#9E3B33",
  name: "Sappanwood",
  colorCategory: FabricColor.Red,
  id: "sappanwood",
};

export const Pomegranate = {
  code: "#b53d45",
  name: "Pomegranate",
  colorCategory: FabricColor.Red,
  id: "pomegranate",
};

// purple

export const DustyViolet: Color = {
  code: "#b090c7",
  name: "Dusty Violet",
  colorCategory: FabricColor.Purple,
  id: "dusty-violet",
};

export const Murasaki: Color = {
  code: "#4f284b",
  name: "Murasaki",
  colorCategory: FabricColor.Purple,
  id: "murasaki",
};

export const Raisin: Color = {
  code: "#6A4E6E",
  name: "Raisin",
  colorCategory: FabricColor.Purple,
  id: "raisin",
};

export const AnilinePurple: Color = {
  code: "#8D029B",
  name: "Aniline Purple", // https://en.wikipedia.org/wiki/Mauveine
  colorCategory: FabricColor.Purple,
  id: "aniline-purple",
};

// blue

export const AbyssalBlue: Color = {
  code: "#142349",
  colorCategory: FabricColor.Blue,
  name: "Abyssal Blue", // original
  id: "abyssal-blue",
};

export const DeepIndigo: Color = {
  code: "#23395B",
  name: "Deep Indigo",
  colorCategory: FabricColor.Blue,
  id: "deep-indigo",
};

export const Cobalt: Color = {
  code: "#0047AB",
  name: "Cobalt",
  colorCategory: FabricColor.Blue,
  id: "cobalt",
};

export const WoadSky: Color = {
  code: "#6D8EAD",
  colorCategory: FabricColor.Blue,
  name: "Woad Sky",
  id: "woad-sky",
};

// cyan & teal
// "is it blue or green? i don't know. thats scary."

export const Verdigris: Color = {
  code: "#43B3AE",
  name: "Verdigris",
  colorCategory: FabricColor.Green,
  id: "verdigris",
};

export const SeaFoam: Color = {
  code: "#79bcc2",
  name: "Sea Foam", // risograph colors
  colorCategory: FabricColor.Blue,
  id: "sea-foam",
};

// green

export const DarkPine: Color = {
  code: "#043d38",
  colorCategory: FabricColor.Green,
  name: "Dark Pine", // original
  id: "dark-pine",
};

export const Terrestrial: Color = {
  code: "#256b4f",
  colorCategory: FabricColor.Green,
  name: "Terrestrial", // short names
  id: "terrestrial",
};

export const Artichoke: Color = {
  code: "#44624a",
  colorCategory: FabricColor.Green,
  name: "Artichoke",
  id: "artichoke",
};

export const GreenTea: Color = {
  code: "#96ae9a",
  colorCategory: FabricColor.Green,
  name: "Green Tea",
  id: "green-tea",
};

// candidates:
// #50C878
// #6ED3A7
// #507D2A buckthorn / sap
// #4CBB17 kelly green

// yellow & orange

export const Saffron: Color = {
  code: "#eec82f",
  colorCategory: FabricColor.Yellow,
  name: "Saffron",
  id: "saffron",
};

export const Pumpkin: Color = {
  code: "#FF7518",
  colorCategory: FabricColor.Orange,
  name: "Pumpkin",
  id: "pumpkin",
};

export const Sunlight: Color = {
  code: "#ebcd95",
  colorCategory: FabricColor.Yellow,
  name: "Sunlight",
  id: "sunlight",
};

// candidates:
// #C25934 copper
// #C96A2B
// #D8B84A
// #D99B26
// #C7922E
// #B87A3D

// brown

export const RootBeer: Color = {
  code: "#3a130a",
  colorCategory: FabricColor.Brown,
  name: "Root Beer", // original name
  id: "root-beer",
};

export const Cappuccino: Color = {
  code: "#72554b",
  colorCategory: FabricColor.Brown,
  name: "Cappuccino",
  id: "cappuccino",
};

export const Oatmeal: Color = {
  code: "#bb9e7c",
  colorCategory: FabricColor.Brown,
  name: "Oatmeal",
  id: "oatmeal",
};

// candidates:
// #4A3728
// #754C36
// #8C7D70
// #A07C58
// #A08858
