import Color from "color";

/**
 * A 2D array of RGB or RGBA hex colors as pixels
 *
 * @example [['#ffffff']] // a pixel for ants....
 *
 * @example [
 *  ['#FFFFFF', '#FFFF00', '#FF0000'],
 *  ['#00FFFF', '#00FF00', '#000000'],
 *  ['#0000FF', '#000000', '#000000'],
 * ]
 */
export type ColorArray = Array<Array<string>>;

/**
 * Converts an array of strings to a four-channel (RGBA) buffer.
 *
 * If you send in something non-rectangular, that's a you-problem.
 * ColorArray must have at least 1x1 size
 *
 * Returns the buffer, width, and height for image processing
 */
export const colorArrayToBuffer = (arr: ColorArray) => {
  if (!arr.length || !arr[0].length) {
    throw new Error("Color array must have a width and a height");
  }

  const height = arr.length;
  const width = arr[0].length;

  const buffer = new Uint8Array(height * width * 4);
  for (let y = 0; y < arr.length; y++) {
    if (arr[y].length !== width) {
      throw new Error("Color array must be strictly rectangular");
    }
    for (let x = 0; x < arr[y].length; x++) {
      const color = Color(arr[y][x]); // throws error if invalid
      const index = (y * width + x) * 4;

      buffer[index] = color.red();
      buffer[index + 1] = color.green();
      buffer[index + 2] = color.blue();
      buffer[index + 3] = color.alpha() * 255;
    }
  }

  return { buffer, width, height };
};
