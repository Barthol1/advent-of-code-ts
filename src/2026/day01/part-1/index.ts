import { open } from 'fs/promises'


async function solve() {
    const file = await open("src/2026/day01/input.txt");

    const numberFrequency = new Map<string, number>();

    for await (const line of file.readLines()) {
        numberFrequency.set(line, (numberFrequency.get(line) ?? 0) + 1)
    }

    const newMap = Array.from(numberFrequency).sort((a, b) => {
        return a[1] > b[1] ? -1 : 0
    })

    console.log(parseInt(newMap[0][0]) * parseInt(newMap[1][0]) * parseInt(newMap[2][0]))
}

export default solve