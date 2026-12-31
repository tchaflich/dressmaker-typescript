import { generateGradient } from "./generateGradient.ts";

describe("generateGradient", () => {
  test("number of steps less than 2 throws error", () => {
    expect(() =>
      generateGradient({
        startColor: "#ffffff",
        endColor: "#ffffff",
        steps: 0,
      }),
    ).toThrow();
    expect(() =>
      generateGradient({
        startColor: "#ffffff",
        endColor: "#ffffff",
        steps: 1,
      }),
    ).toThrow();
    expect(() =>
      generateGradient({
        startColor: "#ffffff",
        endColor: "#ffffff",
        steps: 2,
      }),
    ).not.toThrow();
  });
  test("gradient with 2 steps returns start and end", () => {
    expect(
      generateGradient({
        startColor: "#00000000",
        endColor: "#FFFFFFFF",
        steps: 2,
      }),
    ).toEqual(["#00000000", "#FFFFFFFF"]);
  });
  test("gradient with 3 steps returns start, midpoint, end", () => {
    expect(
      generateGradient({
        startColor: "#000000FF",
        endColor: "#FFFFFFFF",
        steps: 3,
      }),
    ).toEqual(["#000000FF", "#808080FF", "#FFFFFFFF"]);
  });
  test("takes the short way around a hue path (forward test)", () => {
    expect(
      generateGradient({
        startColor: "#bb9e7c",
        endColor: "#6A4E6E",
        steps: 10,
      }),
    ).toEqual([
      "#BB9E7CFF",
      "#B28C77FF",
      "#AA7C72FF",
      "#A16D6EFF",
      "#996872FF",
      "#906375FF",
      "#885E76FF",
      "#7F5976FF",
      "#775374FF",
      "#6A4E6EFF",
    ]);
  });
  test("takes the short way around a hue path (reverse test)", () => {
    expect(
      generateGradient({
        endColor: "#bb9e7c",
        startColor: "#6A4E6E",
        steps: 10,
      }),
    ).toEqual([
      "#6A4E6EFF",
      "#775374FF",
      "#7F5976FF",
      "#885E76FF",
      "#906375FF",
      "#996872FF",
      "#A16D6EFF",
      "#AA7C72FF",
      "#B28C77FF",
      "#BB9E7CFF",
    ]);
  });
});
