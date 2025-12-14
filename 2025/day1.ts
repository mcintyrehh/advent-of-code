import { input } from "./day1-input.ts";

/**
 * Constraints:
 *  cyclic dial 0->99
 *
 * Pseudo:
 *  load input, parse lines into an array
 *
 *  Need state for: current position, number of 0s
 *
 *  util for line -> L/R, #
 */

let currentNumber = 50;
let zeroCounter = 0;

const rotationInputs: string[] = input.trim().split("\n");

const splitInput = (
  input: string
): { direction: "L" | "R"; distance: number } => {
  const direction = input[0] as "L" | "R";
  const distance = Number(input.slice(1));
  return { direction, distance };
};

/** Part 1 */
rotationInputs.forEach((input) => {
  const { direction, distance } = splitInput(input);
  const directionMod = direction === "R" ? 1 : -1;

  const distanceVector = distance * directionMod;
  currentNumber = (currentNumber + distanceVector + 100) % 100;

  if (currentNumber === 0) zeroCounter++;
});

console.log("~~~ part1 ~~~ and the password is...", zeroCounter);

/** Part 2 */

let currentNumber2 = 50;
let zeroCounter2 = 0;

rotationInputs.forEach((input: string) => {
  const { direction, distance } = splitInput(input);

  const directionMod = direction === "R" ? 1 : -1;
  const distanceVector = distance * directionMod;

  const numFullWraps = Math.floor(Math.abs(distanceVector) / 100);
  zeroCounter2 += numFullWraps;

  const leftoverSpin = distanceVector % 100;
  const unwrappedEnd = currentNumber2 + leftoverSpin;

  if (
    (currentNumber2 > 0 && unwrappedEnd < 0) ||
    (currentNumber2 < 0 && unwrappedEnd > 0) ||
    Math.floor(Math.abs(unwrappedEnd) / 100) > 0 ||
    unwrappedEnd % 100 === 0
  ) {
    zeroCounter2++;
  }
  currentNumber2 = (unwrappedEnd + 100) % 100;
});

console.log("~~~ part2 ~~~ and the password is...", zeroCounter2);
