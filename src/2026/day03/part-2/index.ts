import getLines from "../../../utilities/get-lines";

export default function solve() {
  const lines = getLines("src/2026/day03/input.txt");
  let totalSquares = 0;

  // x, y coordinate array.
  const trees: [number, number][] = [];

  // Build array of all tree locations
  for (let y = 0; y < lines.length; y++) {
    const line = lines[y];

    for (let x = 0; x < line.length; x++) {
      const char = line[x];

      if (char === "#") trees.push([x, y]);
    }
  }

  // For easy lookup.
  const treeSet = new Set(trees.map(([x, y]) => `${x},${y}`));

  for (let i = 0; i < trees.length; i++) {
    const coordinate = trees[i];

    for (let j = 0; j < trees.length; j++) {
      if (i === j) continue;

      const pairCoordinate = trees[j];

      // Get distance between 2 coordinates
      // apply rotation with distance
      // each rotation which has trees at every distance is a hit.

      const dx = pairCoordinate[0] - coordinate[0];
      const dy = pairCoordinate[1] - coordinate[1];

      const rotationOffset90Degrees = { x: -dy, y: dx };

      if (!(dx > 0 && dy >= 0)) continue;

      const c = {
        x: pairCoordinate[0] + rotationOffset90Degrees.x,
        y: pairCoordinate[1] + rotationOffset90Degrees.y,
      };

      const d = {
        x: coordinate[0] + rotationOffset90Degrees.x,
        y: coordinate[1] + rotationOffset90Degrees.y,
      };

      if (treeSet.has(`${c.x},${c.y}`) && treeSet.has(`${d.x},${d.y}`))
        totalSquares++;
    }
  }

  console.log(totalSquares);
}
