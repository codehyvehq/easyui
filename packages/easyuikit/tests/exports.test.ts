// Bundlers that split server and client code refuse a name that two files export, even when both
// mean the same thing.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';

test('each name is exported by one file', async () => {
    const files = [...readFileSync(resolve('src/index.ts'), 'utf8').matchAll(/export \* from '\.\/(.+)\.js'/g)];
    const seen = new Map<string, string>();
    const twice: Array<string> = [];
    for (const [, path] of files) {
        const module = (await import(resolve(`src/${path}.js`))) as Record<string, unknown>;
        for (const name of Object.keys(module)) {
            if (seen.has(name)) twice.push(`${name}: ${seen.get(name)}, ${path}`);
            else seen.set(name, path!);
        }
    }
    expect(files.length).toBeGreaterThan(100);
    expect(twice).toEqual([]);
});
