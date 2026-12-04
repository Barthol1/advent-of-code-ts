import { getCharacters } from "../../../utilities/get-lines";

const FILE_PATH = "src/2026/day02/input.txt";
const COLOR_PATTERN = "roygbv";

export default async function solve() {
  const characters = getCharacters(FILE_PATH);

  let currIndex = 0;
  let traveledDistance = 0;

  characters.forEach((value) => {
    const difference =
      currIndex === COLOR_PATTERN.indexOf(value)
        ? 6
        : (COLOR_PATTERN.indexOf(value) - currIndex + 6) % 6;

    traveledDistance += difference;
    currIndex = COLOR_PATTERN.indexOf(value);
  });

  console.log(traveledDistance);
}
