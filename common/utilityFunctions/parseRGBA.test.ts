import { parseRGBA } from "./parseRGBA.ts";

describe("parseRGB", () => {
  describe("six-digit hex", () => {
    test.each([
      { hex: "#000000", red: 0, green: 0, blue: 0, alpha: 255 },
      { hex: "#ffffff", red: 255, green: 255, blue: 255, alpha: 255 },
      { hex: "#ff0000", red: 255, green: 0, blue: 0, alpha: 255 },
      { hex: "#00ff00", red: 0, green: 255, blue: 0, alpha: 255 },
      { hex: "#0000ff", red: 0, green: 0, blue: 255, alpha: 255 },
    ])(
      `$hex -> ($red, $green, $blue, $alpha)`,
      ({ hex, red, green, blue, alpha }) => {
        expect(parseRGBA(hex)).toEqual({ red, green, blue, alpha });
      },
    );
    test("not case sensitive", () => {
      expect(parseRGBA("#fFaAbB")).toEqual({
        red: 255,
        green: 170,
        blue: 187,
        alpha: 255,
      });
    });
  });
  describe("eight-digit hex", () => {
    test.each([
      { hex: "#00000000", red: 0, green: 0, blue: 0, alpha: 0 },
      { hex: "#000000ff", red: 0, green: 0, blue: 0, alpha: 255 },
      { hex: "#ffffff00", red: 255, green: 255, blue: 255, alpha: 0 },
      { hex: "#ffffff55", red: 255, green: 255, blue: 255, alpha: 85 },
    ])(
      `$hex -> ($red, $green, $blue, $alpha)`,
      ({ hex, red, green, blue, alpha }) => {
        expect(parseRGBA(hex)).toEqual({ red, green, blue, alpha });
      },
    );
    test("not case sensitive", () => {
      expect(parseRGBA("#fFaAbBCc")).toEqual({
        red: 255,
        green: 170,
        blue: 187,
        alpha: 204,
      });
    });
  });
  test("throws error for garbage format", () => {
    expect(() => parseRGBA("fake-junk")).toThrow();
  });
});
