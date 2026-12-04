export default function measure(
    fn: () => void,
    amountOfRuns: number = 0,
    runDurations: number[] = [],
): void {
    const start = performance.now();
    fn();
    const end = performance.now();

    runDurations.push((end - start) * 1000); // Convert to microseconds

    if (amountOfRuns > 0) {
        measure(fn, amountOfRuns - 1, runDurations);
    } else {
        const average =
            runDurations.reduce((a, b) => a + b, 0) / runDurations.length;

        console.log("Average execution time:", average.toFixed(5), "µs");
    }
}
