/**
 * Builds `dist/`: one JavaScript module and one declaration for each source file, the style sheets
 * for apps with Tailwind, and `styles.css` compiled for apps without it.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, globSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const run = (command: string, ...args: Array<string>) =>
    execFileSync('pnpm', ['exec', command, ...args], { cwd: root, stdio: 'inherit' });

rmSync(`${root}/dist`, { recursive: true, force: true });
run('tsc', '--project', 'tsconfig.build.json');

// Under the older `moduleResolution` of `node10`, TypeScript does not find this type and would then
// take any variant. So it is written out.
const value = 'import("clsx").ClassValue';
const classProp = `({ class: ${value}; className?: never } | { class?: never; className: ${value} } | { class?: never; className?: never })`;
for (const file of globSync(`${root}/dist/**/*.d.ts`)) {
    const text = readFileSync(file, 'utf8');
    writeFileSync(file, text.replaceAll('import("class-variance-authority/types").ClassProp', classProp));
}
cpSync(`${root}/src/styles`, `${root}/dist/styles`, {
    recursive: true,
    filter: (path) => !path.endsWith('index.css'),
});
run('tailwindcss', '--input', 'src/styles/index.css', '--output', 'dist/styles.css', '--minify');
