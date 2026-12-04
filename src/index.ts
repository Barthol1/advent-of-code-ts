import day01Part1 from "./2026/day01/part-1";
import day01Part2 from "./2026/day01/part-2";
import day02Part1 from "./2026/day02/part-1";
import day02Part2 from "./2026/day02/part-2";
import day03Part1 from "./2026/day03/part-1";
import day03Part2 from "./2026/day03/part-2";
import day04Part1 from "./2026/day04/part-1";
import measure from "./utilities/measure-function";

const solutions: Record<string, () => void> = {
    "2026/day01/part-1": day01Part1,
    "2026/day01/part-2": day01Part2,
    "2026/day02/part-1": day02Part1,
    "2026/day02/part-2": day02Part2,
    "2026/day03/part-1": day03Part1,
    "2026/day03/part-2": day03Part2,
    "2026/day04/part-1": day04Part1,
};

function init() {
    const args = process.argv.slice(2);
    const [solutionKey, flagArgs] = args;

    const solution = solutions[solutionKey];

    // execute the last registered solution if no argument is given.
    if (!solution) {
        measure(Object.values(solutions).pop()!);
    }
}

init();
