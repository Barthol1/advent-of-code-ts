import getLines from "../../../utilities/get-lines";

export default function solve() {
    const lines = getLines("src/2026/day04/input.txt");
    let totalInstructions = 0;

    for (let y = 0; y < lines.length; y++) {
        const sampleLine = lines[y];

        for (let j = 1; j <= sampleLine.length; j++) {
            const slot = new Map<number, string>();

            let good = true;

            for (let i = 0; i < sampleLine.length; i++) {
                if (sampleLine[i] === "?") continue;

                const currentSlot = slot.get(i % j);

                // When the slot index does not have a character, add it.
                if (!currentSlot) {
                    slot.set(i % j, sampleLine[i]);
                }

                // If the slot contains a color different then on the current slot index, break.
                if (slot.get(i % j) !== sampleLine[i]) {
                    good = false;
                    break;
                }
            }

            if (good) {
                totalInstructions += j;

                break;
            }
        }
    }

    console.log(totalInstructions);
}
