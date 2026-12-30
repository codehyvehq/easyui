/**
 * The package as an app gets it: packed, installed in a folder of its own, and used from there with
 * each way TypeScript and Node find a module. Needs a build, so it runs with `pnpm check:package`.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import ts from 'typescript';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';

const entries = [
    '@codehyve/easyui',
    '@codehyve/easyui/inertia',
    '@codehyve/easyui/next',
    '@codehyve/easyui/react-router',
    '@codehyve/easyui/tanstack-router',
];
const app = resolve('.consumer');
const installed = join(app, 'node_modules/@codehyve/easyui');

const code = `
import '@codehyve/easyui/styles.css';
import { Button, cn, DataTable, type ButtonProps, type DataTableColumn } from '@codehyve/easyui';
${entries
    .slice(1)
    .map((entry, index) => `import { EasyUIProvider as Provider${index} } from '${entry}';`)
    .join('\n')}

interface Invoice { id: string; total: number }
const columns: Array<DataTableColumn<Invoice>> = [{ id: 'total', header: 'Total', cell: (row) => row.total.toFixed(2) }];
const props: ButtonProps = { children: 'Save' };
export const App = () => (
    <Provider0>
        <Button {...props} className={cn('w-full')} />
        <DataTable columns={columns} data={[]} getRowId={(row) => row.id} />
    </Provider0>
);
export const others = [Provider1, Provider2, Provider3];
// @ts-expect-error: a variant that does not exist
export const Wrong = () => <Button variant="nothing" />;
`;

beforeAll(() => {
    rmSync(app, { recursive: true, force: true });
    mkdirSync(installed, { recursive: true });
    execFileSync('pnpm', ['pack', '--out', join(app, 'easyui.tgz')], { stdio: 'pipe' });
    execFileSync('tar', ['-xzf', join(app, 'easyui.tgz'), '-C', installed, '--strip-components', '1']);
    writeFileSync(join(app, 'package.json'), '{ "private": true, "type": "module" }');
    writeFileSync(join(app, 'app.tsx'), code);
});
afterAll(() => rmSync(app, { recursive: true, force: true }));

describe('TypeScript', () => {
    const { ModuleKind, ModuleResolutionKind } = ts;
    test.each([
        ['bundler', ModuleKind.ESNext, ModuleResolutionKind.Bundler],
        ['nodenext', ModuleKind.NodeNext, ModuleResolutionKind.NodeNext],
        ['node16', ModuleKind.Node16, ModuleResolutionKind.Node16],
        ['node10', ModuleKind.ESNext, ModuleResolutionKind.Node10],
    ])('an app with moduleResolution %s and every strict check compiles', { timeout: 60_000 }, (_, module, how) => {
        const program = ts.createProgram([join(app, 'app.tsx')], {
            target: ts.ScriptTarget.ES2022,
            lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
            module,
            moduleResolution: how,
            jsx: ts.JsxEmit.ReactJSX,
            strict: true,
            exactOptionalPropertyTypes: true,
            noUncheckedIndexedAccess: true,
            noPropertyAccessFromIndexSignature: true,
            // Some of the routers do not pass this in the oldest way.
            skipLibCheck: how === ModuleResolutionKind.Node10,
            // TypeScript 6 still knows node10, but wants to hear that this is meant.
            ...(how === ModuleResolutionKind.Node10 && { ignoreDeprecations: '6.0' }),
            esModuleInterop: true,
            types: ['react'],
            noEmit: true,
        });
        const problems = ts
            .getPreEmitDiagnostics(program)
            .map(({ file, messageText }) => `${file?.fileName}: ${ts.flattenDiagnosticMessageText(messageText, '\n')}`);
        expect(problems).toEqual([]);
    });

    test('an editor can open the source of what it imports', () => {
        const declarations = readdirSync(join(installed, 'dist'), { recursive: true, encoding: 'utf8' }).filter(
            (path) => path.endsWith('.d.ts') && path !== join('styles', 'css.d.ts'),
        );
        expect(declarations.length).toBeGreaterThan(100);
        for (const path of declarations) {
            const file = join(installed, 'dist', path);
            const map = JSON.parse(readFileSync(`${file}.map`, 'utf8')) as { sources: Array<string> };
            for (const source of map.sources) expect(existsSync(resolve(dirname(file), source)), path).toBe(true);
        }
    });
});

describe('Node', () => {
    const run = (type: 'module' | 'commonjs', script: string) =>
        execFileSync('node', [`--input-type=${type}`, '--eval', script], { cwd: app, encoding: 'utf8' });

    test.each(entries)('%s is a standard ES module that Node loads as it is', (entry) => {
        expect(run('module', `console.log(Object.keys(await import('${entry}')).length > 0)`)).toContain('true');
    });

    test.each(entries)('%s loads with require', (entry) => {
        expect(run('commonjs', `console.log(Object.keys(require('${entry}')).length > 0)`)).toContain('true');
    });

    test('the Next.js adapter draws its links on a plain server', () => {
        const script = `
            import { createElement as h } from 'react';
            import { renderToString } from 'react-dom/server';
            import { AppLink } from '@codehyve/easyui';
            import { EasyUIProvider } from '@codehyve/easyui/next';
            console.log(renderToString(h(EasyUIProvider, null, h(AppLink, { href: '/a' }, 'A'))));`;
        expect(run('module', script)).toContain('href="/a"');
    });
});
