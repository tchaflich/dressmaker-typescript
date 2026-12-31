import Color from "color";

type GenerateGradientArguments = {
  /**
   * The color to start with
   * @example #00ff00
   */
  startColor: string;

  /**
   * The color to end with
   * @example #0000ff
   */
  endColor: string;

  /**
   * The number of discrete steps to use, including both start and end
   * No maximum, but if you choose a hilariously large number you may get some weird behavior
   * @min 2
   * @example 24
   */
  steps: number;
};

/**
 * Creates an array of colors $steps long, starting with $startColor and ending with $endColor
 * Uses HSL to create a smoother blend
 * @example ({ startColor: '#00ff00', endColor: '#0000ff', steps: 2 }) => ['#00ff00', '#0000ff']
 * @example ({ startColor: '#00ff00', endColor: '#0000ff', steps: 3 }) => ['#00ff00', '#008080', '#0000ff']
 */
export const generateGradient = ({
  startColor,
  endColor,
  steps,
}: GenerateGradientArguments): Array<string> => {
  if (steps < 2) {
    throw new Error("Gradient must have at least 2 steps");
  }

  const start = Color(startColor);
  const end = Color(endColor);
  let startHue = start.hue();
  let endHue = end.hue();
  if (startHue - endHue > 180) {
    endHue = endHue + 360;
  } else if (endHue - startHue > 180) {
    startHue = startHue + 360;
  }

  return new Array(steps).fill(null).map((_, index) => {
    const ratio = index / (steps - 1);

    const hue = (endHue - startHue) * ratio + startHue;
    const value = (end.value() - start.value()) * ratio + start.value();
    const saturationv =
      (end.saturationv() - start.saturationv()) * ratio + start.saturationv();
    const alpha = (end.alpha() - start.alpha()) * ratio + start.alpha();

    return Color.hsv(hue, saturationv, value).alpha(alpha).hexa();
  });
};
