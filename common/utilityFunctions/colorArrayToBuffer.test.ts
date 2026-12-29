import { colorArrayToBuffer } from "./colorArrayToBuffer.ts";

describe("colorArrayToBuffer", () => {
  describe("1x1 px", () => {
    test("white six-digit hex to [255, 255, 255, 255]", () => {
      const colorArray = [["#ffffff"]];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(1);
      expect(height).toBe(1);
      expect(Array.from(buffer)).toEqual([255, 255, 255, 255]);
    });
    test("white eight-digit hex to [255, 255, 255, 255]", () => {
      const colorArray = [["#ffffffff"]];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(1);
      expect(height).toBe(1);
      expect(Array.from(buffer)).toEqual([255, 255, 255, 255]);
    });
    test("translucent cyan", () => {
      const colorArray = [["#00ffff52"]];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(1);
      expect(height).toBe(1);
      expect(Array.from(buffer)).toEqual([0, 255, 255, 82]);
    });
    test("invisible pixel", () => {
      const colorArray = [["#ff000000"]];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(1);
      expect(height).toBe(1);
      expect(Array.from(buffer)).toEqual([255, 0, 0, 0]);
    });
  });
  describe("larger area", () => {
    test("2x4 px", () => {
      const colorArray = [
        ["#ffffff", "#ffff00"],
        ["#ff00ff", "#00ffff"],
        ["#ff0000", "#00ff00"],
        ["#0000ff", "#000000"],
      ];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(2);
      expect(height).toBe(4);
      expect(Array.from(buffer)).toEqual([
        /* white */ 255, 255, 255, 255, /* yellow */ 255, 255, 0, 255,
        /* magenta */ 255, 0, 255, 255, /* cyan */ 0, 255, 255, 255,
        /* red */ 255, 0, 0, 255, /* green */ 0, 255, 0, 255, /* blue */ 0, 0,
        255, 255, /* black */ 0, 0, 0, 255,
      ]);
    });
    test("4x2 px", () => {
      const colorArray = [
        ["#ffffff", "#ffff00", "#ff00ff", "#00ffff"],
        ["#ff0000", "#00ff00", "#0000ff", "#000000"],
      ];
      const { buffer, width, height } = colorArrayToBuffer(colorArray);
      expect(width).toBe(4);
      expect(height).toBe(2);
      expect(Array.from(buffer)).toEqual([
        /* white */ 255, 255, 255, 255, /* yellow */ 255, 255, 0, 255,
        /* magenta */ 255, 0, 255, 255, /* cyan */ 0, 255, 255, 255,
        /* red */ 255, 0, 0, 255, /* green */ 0, 255, 0, 255, /* blue */ 0, 0,
        255, 255, /* black */ 0, 0, 0, 255,
      ]);
    });
  });
  describe("error handling", () => {
    test("empty array throws error", () => {
      expect(() => colorArrayToBuffer([])).toThrow();
      expect(() => colorArrayToBuffer([[]])).toThrow();
    });
    test("missing a pixel (non top row)", () => {
      expect(() =>
        colorArrayToBuffer([
          ["#fff", "#fff"],
          ["#fff"],
          ["#fff", "#fff"],
          ["#fff", "#fff"],
        ]),
      ).toThrow();
    });
    test("missing a pixel (top row)", () => {
      expect(() =>
        colorArrayToBuffer([
          ["#fff", "#fff"],
          ["#fff", "#fff", "#fff"],
          ["#fff", "#fff", "#fff"],
          ["#fff", "#fff", "#fff"],
        ]),
      ).toThrow();
    });
    test("extra pixel (non top row)", () => {
      expect(() =>
        colorArrayToBuffer([
          ["#fff", "#fff"],
          ["#fff", "#fff", "#fff"],
          ["#fff", "#fff"],
          ["#fff", "#fff"],
        ]),
      ).toThrow();
    });
  });
});
