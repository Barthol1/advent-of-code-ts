import getLines from "../../../utilities/get-lines";

export default function solve() {
  const lines = getLines("src/2026/day03/input.txt");

  // Each entry is a y coordinate combined with a set of x coordinates.
  const coordinates = new Map<number, Set<number>>();

  let totalSquares = 0;

  // Build Map of tree coordinates.
  for (let y = 0; y < lines.length; y++) {
    const line = lines[y];
    const xCoordinates = new Set<number>();

    for (let x = 0; x < line.length; x++) {
      const char = line[x];

      // Not a tree.
      if (char !== "#") continue;

      xCoordinates.add(x);
    }

    coordinates.set(y, xCoordinates);
  }

  // Try pairs of tree positions on the x axis, and check if same pairs exist further down the y axis.
  for (let y = 0; y < lines.length; y++) {
    // No coordinates on this line.
    if (!coordinates.has(y)) continue;

    const xCoordinates = Array.from(coordinates.get(y)!);

    for (let x = 0; x < xCoordinates.length - 1; x++) {
      // Check all x pairs.
      for (let j = x + 1; j < xCoordinates.length; j++) {
        // Move downward by the difference between x coordinates to form a square.
        const yOffset = xCoordinates[j] - xCoordinates[x];

        if (
          coordinates.get(y + yOffset)?.has(xCoordinates[j]) &&
          coordinates.get(y + yOffset)?.has(xCoordinates[x])
        )
          totalSquares += 1;
      }
    }
  }

  console.log(totalSquares);
}
