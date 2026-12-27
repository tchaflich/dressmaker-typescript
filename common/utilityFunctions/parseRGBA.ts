// [0-255]
export type RGBA = {
  red: number;
  green: number;
  blue: number;
  alpha: number;
};

/**
 * Converts a hex string to RGBA [0-255]
 * @example "#c0ffee" => { red: 192, green: 255, blue: 238, alpha: 255 }
 * @example "#deadbeef" => { red: 222, green: 173, blue: 190, alpha: 239 }
 */
export const parseRGBA = (str: string): RGBA => {
  // six-digit hex
  if (/^#[0-9a-f]{6}$/i.test(str)) {
    return {
      red: parseInt(str.substring(1, 3), 16),
      green: parseInt(str.substring(3, 5), 16),
      blue: parseInt(str.substring(5, 7), 16),
      alpha: 255,
    };
  }

  // eight-digit hex
  if (/^#[0-9a-f]{8}$/i.test(str)) {
    return {
      red: parseInt(str.substring(1, 3), 16),
      green: parseInt(str.substring(3, 5), 16),
      blue: parseInt(str.substring(5, 7), 16),
      alpha: parseInt(str.substring(7, 9), 16),
    };
  }

  throw new Error(`String "${str}" did not match any known color format`);
};
