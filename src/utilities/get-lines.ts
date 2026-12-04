import { readFileSync } from 'fs';

export default function getLines(file: string): string[] {
    return readFileSync(file, 'utf8').split(/\r?\n/);
}

export function getCharacters(file: string): string[] {
    return readFileSync(file, 'utf-8').split('');
}
    