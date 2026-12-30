import lodash from "lodash";
import { Sharp } from "sharp";

export enum ImageProcessType {
  Blur = "blur",
}

type ImageProcessBlur = {
  /**
   * How much to blur it
   * - 0 is none
   * - 10 is a little
   * - 50 is getting kinda blurry
   * - 100 is blurred af
   * @min 0
   * @max 100
   */
  amount: number;
};

export type ImageProcessInstruction = {
  type: ImageProcessType;
} & ImageProcessBlur;

type ImageProcessorFunction = (
  image: Sharp,
  instruction: ImageProcessInstruction,
) => void;

const processImageBlur = (
  image: Sharp,
  instruction: ImageProcessInstruction,
) => {
  if (instruction.amount === 0) {
    return;
  }
  image.blur({
    sigma: lodash.clamp(instruction.amount / 100, 0.3, 5),
  });
};

const processors: Record<ImageProcessType, ImageProcessorFunction> = {
  [ImageProcessType.Blur]: processImageBlur,
};

export const processImage = (
  image: Sharp,
  instructions: ImageProcessInstruction[],
) => {
  instructions.forEach((instruction) => {
    processors[instruction.type](image, instruction);
  });
};
