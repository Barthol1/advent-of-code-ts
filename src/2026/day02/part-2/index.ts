import { getCharacters } from "../../../utilities/get-lines";

const FILE_PATH = "src/2026/day02/input.txt";
const COLOR_PATTERN = "roygbv";

export default async function solve() {
  const characters = getCharacters(FILE_PATH);

  let currIndex = 0;
  let traveledDistance = 0;
  let totalLength = characters.length;

  const colorAmounts = new Map<string, number>();

  characters.forEach((value) =>
    colorAmounts.set(value, (colorAmounts.get(value) ?? 0) + 1),
  );

  while (true) {
    // walk back in the char index
    for (let i = 0; i < 6; i++) {
      const currentCharIndex = (currIndex - i + 6) % 6;
      const currentChar = COLOR_PATTERN.charAt(currentCharIndex);
      const currentCount = colorAmounts.get(currentChar) ?? 0;

      // No amount left to consume.
      if (currentCount <= 0) continue;

      // Consume 1.
      colorAmounts.set(currentChar, currentCount - 1);
      totalLength -= 1;

      // Calculate the distance.
      const difference =
        currIndex === COLOR_PATTERN.indexOf(currentChar)
          ? 6
          : (COLOR_PATTERN.indexOf(currentChar) - currIndex + 6) % 6;

      traveledDistance += difference;
      currIndex = currentCharIndex;

      // Since we found a match, we should remain on i
      break;
    }

    if (totalLength === 0) break;
  }

  console.log(traveledDistance);
}
