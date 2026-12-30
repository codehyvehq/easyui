// Types are part of the package: what an app writes compiles, and mistakes do not.
import type { ComponentProps, ReactNode } from 'react';
import { resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, expectTypeOf, test } from 'vitest';

import type * as Inertia from '../src/adapters/inertia.js';
import type * as Next from '../src/adapters/next.js';
import type * as ReactRouter from '../src/adapters/react-router.js';
import type * as TanStack from '../src/adapters/tanstack-router.js';
import type { ButtonProps, DataTableColumn, LinkComponent, SidebarMenuProps } from '../src/index.js';
import { Button, DataTable, LinkProvider } from '../src/index.js';

const source = resolve('src/index.ts');

test('every component exports the type of its props', { timeout: 60_000 }, () => {
    const program = ts.createProgram([source], {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        jsx: ts.JsxEmit.ReactJSX,
        strict: true,
        skipLibCheck: true,
        types: [],
    });
    const checker = program.getTypeChecker();
    const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(source)!)!);
    const names = new Set(exports.map(({ name }) => name));
    const missing = exports
        .map((entry) => (entry.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(entry) : entry))
        .filter((symbol) => {
            const at = symbol.declarations?.[0];
            if (!at || !(symbol.flags & ts.SymbolFlags.Value) || !/^[A-Z]+[a-z]/.test(symbol.name)) return false;
            const [call] = checker.getTypeOfSymbolAtLocation(symbol, at).getCallSignatures();
            return call?.parameters.length && !names.has(`${symbol.name}Props`);
        })
        .map(({ name }) => name);
    expect(missing).toEqual([]);
});

describe('what an app writes', () => {
    test('the adapters are interchangeable', () => {
        expectTypeOf<typeof Inertia>().toEqualTypeOf<typeof Next>();
        expectTypeOf<typeof Next>().toEqualTypeOf<typeof ReactRouter>();
        expectTypeOf<typeof ReactRouter>().toEqualTypeOf<typeof TanStack>();
        expectTypeOf<ReturnType<typeof Next.useCurrentPath>>().toBeString();
        expectTypeOf<ReturnType<typeof Next.useNavigateTo>>().toEqualTypeOf<(href: string) => void>();
        expectTypeOf<ComponentProps<typeof Next.EasyUIProvider>>().toEqualTypeOf<{
            children: ReactNode;
            locale?: string;
        }>();
    });

    test('props are named after their component', () => {
        expectTypeOf<ButtonProps>().toEqualTypeOf<ComponentProps<typeof Button>>();
        expectTypeOf<SidebarMenuProps>().toExtend<ComponentProps<'ul'>>();
    });

    test('a table knows its rows', () => {
        type Invoice = { id: string; total: number };
        const columns: Array<DataTableColumn<Invoice>> = [
            { id: 'total', header: 'Total', cell: (row) => row.total, sortValue: (row) => row.total },
        ];
        const data: Array<Invoice> = [];
        void (<DataTable data={data} columns={columns} getRowId={(row) => row.id} />);
        // @ts-expect-error a row has no name
        void (<DataTable data={data} columns={columns} getRowId={(row) => row.name} />);
    });

    test('a wrong prop is refused', () => {
        // @ts-expect-error there is no such variant
        void (<Button variant="shiny">Save</Button>);
        const needsTo = (props: { to: string }) => <a href={props.to}>Go</a>;
        // @ts-expect-error a link takes `href`
        void (<LinkProvider component={needsTo}>…</LinkProvider>);
        expectTypeOf<(props: ComponentProps<'a'> & { href: string }) => ReactNode>().toExtend<LinkComponent>();
    });
});
