import { PaletteColor } from "../common/colorPalette.ts";
import { plaidToColorArray } from "./plaidToColorArray.ts";

describe("plaidToColorArray", () => {
  test("2x2 plain weave", () => {
    const warp = [
      { size: 1, color: { code: "#ff00ff" } as PaletteColor },
      { size: 1, color: { code: "#ff0000" } as PaletteColor },
    ];
    const weft = [
      { size: 1, color: { code: "#00ff00" } as PaletteColor },
      { size: 1, color: { code: "#0000ff" } as PaletteColor },
    ];

    expect(
      plaidToColorArray({
        warp,
        weft,
        weavePattern: [
          [1, 0],
          [0, 1],
        ],
      }),
    ).toEqual([
      ["#ff00ff", "#0000ff"],
      ["#00ff00", "#ff0000"],
    ]);
  });
  test("defaults to plaid weave", () => {
    const warp = [
      { size: 1, color: { code: "#ff00ff" } as PaletteColor },
      { size: 1, color: { code: "#ff0000" } as PaletteColor },
    ];
    const weft = [
      { size: 1, color: { code: "#00ff00" } as PaletteColor },
      { size: 1, color: { code: "#0000ff" } as PaletteColor },
    ];

    expect(
      plaidToColorArray({
        warp,
        weft,
      }),
    ).toEqual([
      ["#ff00ff", "#0000ff"],
      ["#00ff00", "#ff0000"],
    ]);
  });
  test("weft same as warp", () => {
    const warp = [
      { size: 2, color: { code: "#ff00ff" } as PaletteColor },
      { size: 2, color: { code: "#00ff00" } as PaletteColor },
    ];

    expect(
      plaidToColorArray({
        warp,
        weftSameAsWarp: true,
        weavePattern: [
          [1, 0],
          [0, 1],
        ],
      }),
    ).toEqual([
      ["#ff00ff", "#ff00ff", "#ff00ff", "#00ff00"],
      ["#ff00ff", "#ff00ff", "#00ff00", "#ff00ff"],
      ["#00ff00", "#ff00ff", "#00ff00", "#00ff00"],
      ["#ff00ff", "#00ff00", "#00ff00", "#00ff00"],
    ]);
  });
});
