import { open } from 'fs/promises';

export default async function getLines(file: string) {
    const fileHandle = await open(file);
    const lines: string[] = [];

    for await (const line of fileHandle.readLines()) {
        lines.push(line);
    }

    return lines;
}