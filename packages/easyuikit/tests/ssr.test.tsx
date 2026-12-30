// What a server draws has to be what the browser draws first. React reports each difference.
import { act, screen } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import type { PrintDocumentData } from '../src/index.js';
import {
    AnnouncementBanner,
    Calendar,
    LocaleProvider,
    Pager,
    PrintDocument,
    SidebarMenuSkeleton,
    SidebarProvider,
    useSidebar,
} from '../src/index.js';

beforeEach(() => localStorage.clear());
afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    document.body.innerHTML = '';
});

/** Draws on a server without a browser, then takes over in one, and gives what React complained about. */
async function hydrate(element: React.ReactNode, between: () => void = () => {}) {
    const names = ['window', 'document', 'localStorage'] as const;
    const kept = names.map((name) => Object.getOwnPropertyDescriptor(globalThis, name));
    for (const name of names) Object.defineProperty(globalThis, name, { value: undefined, configurable: true });
    let html: string;
    try {
        html = renderToString(element);
    } finally {
        names.forEach((name, at) => Object.defineProperty(globalThis, name, kept[at]!));
    }
    between();
    const container = document.body.appendChild(document.createElement('div'));
    container.innerHTML = html;
    const complaints: Array<unknown> = [];
    await act(async () => {
        hydrateRoot(container, element, { onRecoverableError: (error) => complaints.push(error) });
    });
    return { html, complaints };
}

test('a banner that was dismissed goes away after hydration', async () => {
    const banner = <AnnouncementBanner storageKey="news">Maintenance on Sunday</AnnouncementBanner>;
    const { complaints } = await hydrate(banner, () => localStorage.setItem('news', '1'));
    expect(complaints).toEqual([]);
    expect(screen.queryByText('Maintenance on Sunday')).not.toBeInTheDocument();
});

test('a sidebar that was closed closes after hydration', async () => {
    const State = () => <output>{useSidebar().state}</output>;
    const sidebar = (
        <SidebarProvider>
            <State />
        </SidebarProvider>
    );
    const { complaints } = await hydrate(sidebar, () => localStorage.setItem('sidebar:open', 'false'));
    expect(complaints).toEqual([]);
    expect(screen.getByRole('status')).toHaveTextContent('collapsed');
});

test('a placeholder has the same width on the server and in the browser', async () => {
    const { complaints, html } = await hydrate(<SidebarMenuSkeleton />);
    expect(complaints).toEqual([]);
    expect(document.body.innerHTML).toContain(/--skeleton-width:\d+%/.exec(html)![0]);
});

test('a document for printing moves to the body after hydration', async () => {
    const { complaints } = await hydrate(
        <PrintDocument
            documents={[
                {
                    title: 'Invoice',
                    number: 'INV-1',
                    date: '2026-03-17',
                    lang: 'en',
                    letterhead: { name: 'Harbor' },
                } as PrintDocumentData,
            ]}
        />,
    );
    expect(complaints).toEqual([]);
    expect(document.querySelectorAll('[data-slot=print-documents]')).toHaveLength(1);
});

test('a calendar survives a server that is still in yesterday', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-03-16T23:59:00') });
    const { complaints } = await hydrate(<Calendar />, () => vi.setSystemTime(new Date('2026-03-17T00:01:00')));
    expect(complaints).toEqual([]);
    expect(document.querySelector('[aria-current=date]')).toHaveTextContent('17');
});

test('numbers are written the same way everywhere, in the language of the app', async () => {
    const pager = <Pager page={1} pageSize={10} total={12345} noun="invoice" onPageChange={() => {}} />;
    expect((await hydrate(pager)).html).toContain('12,345');
    expect((await hydrate(<LocaleProvider locale="de-DE">{pager}</LocaleProvider>)).html).toContain('12.345');
});
