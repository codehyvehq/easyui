import { createInertiaApp, router as inertia } from '@inertiajs/react';
import {
    createMemoryHistory,
    createRootRoute,
    createRoute,
    createRouter,
    Outlet as TanStackOutlet,
    RouterProvider as TanStackProvider,
} from '@tanstack/react-router';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime.js';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime.js';
import { createMemoryRouter, Outlet, RouterProvider } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';

import * as InertiaAdapter from '../src/adapters/inertia.js';
import * as NextAdapter from '../src/adapters/next.js';
import * as ReactRouterAdapter from '../src/adapters/react-router.js';
import * as TanStackAdapter from '../src/adapters/tanstack-router.js';
import { AppLink, Pager } from '../src/index.js';

/** One small app for every router: where it is, a link, and a button that goes somewhere. */
function Shell({ adapter }: { adapter: Pick<typeof ReactRouterAdapter, 'useCurrentPath' | 'useNavigateTo'> }) {
    const path = adapter.useCurrentPath();
    const navigateTo = adapter.useNavigateTo();
    return (
        <>
            <output>{path}</output>
            <AppLink href="/">Home</AppLink>
            <AppLink href="/files/a%20b?tab=all&page=2#top">File</AppLink>
            <AppLink href="/members?role=admin">Members</AppLink>
            <button onClick={() => navigateTo('/billing')}>Billing</button>
        </>
    );
}

afterEach(() => vi.restoreAllMocks());

test('React Router moves without loading the page', async () => {
    const element = (
        <ReactRouterAdapter.EasyUIProvider>
            <Shell adapter={ReactRouterAdapter} />
            <Outlet />
        </ReactRouterAdapter.EasyUIProvider>
    );
    render(<RouterProvider router={createMemoryRouter([{ path: '*', element }])} />);
    expect(screen.getByRole('status')).toHaveTextContent('/');
    await userEvent.click(screen.getByRole('link', { name: 'Members' }));
    expect(screen.getByRole('status')).toHaveTextContent('/members?role=admin');
    await userEvent.click(screen.getByRole('button', { name: 'Billing' }));
    expect(screen.getByRole('status')).toHaveTextContent('/billing');
});

test('TanStack Router moves without loading the page', async () => {
    const root = createRootRoute({
        component: () => (
            <TanStackAdapter.EasyUIProvider>
                <Shell adapter={TanStackAdapter} />
                <TanStackOutlet />
            </TanStackAdapter.EasyUIProvider>
        ),
    });
    const any = createRoute({ getParentRoute: () => root, path: '$' });
    const router = createRouter({
        routeTree: root.addChildren([any]),
        history: createMemoryHistory({ initialEntries: ['/start'] }),
    });
    render(<TanStackProvider router={router as never} />);
    expect(await screen.findByRole('status')).toHaveTextContent('/start');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active');
    expect(screen.getByRole('link', { name: 'File' })).toHaveAttribute('href', '/files/a%20b?tab=all&page=2#top');
    await userEvent.click(screen.getByRole('link', { name: 'Members' }));
    await vi.waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('/members?role=admin'));
    await userEvent.click(screen.getByRole('button', { name: 'Billing' }));
    await vi.waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('/billing'));
});

test('Next.js gets the path from its router and moves with it', async () => {
    const push = vi.fn();
    const router = { push, prefetch: vi.fn(), replace: vi.fn(), back: vi.fn(), forward: vi.fn(), refresh: vi.fn() };
    render(
        <AppRouterContext.Provider value={router as never}>
            <PathnameContext.Provider value="/start">
                <NextAdapter.EasyUIProvider>
                    <Shell adapter={NextAdapter} />
                </NextAdapter.EasyUIProvider>
            </PathnameContext.Provider>
        </AppRouterContext.Provider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('/start');
    expect(screen.getByRole('link', { name: 'Members' })).toHaveAttribute('href', '/members?role=admin');
    await userEvent.click(screen.getByRole('button', { name: 'Billing' }));
    expect(push).toHaveBeenCalledWith('/billing');
});

test('Inertia gives the path of its page and visits others', async () => {
    const visit = vi.spyOn(inertia, 'visit').mockImplementation(() => undefined as never);
    const Page = () => <Shell adapter={InertiaAdapter} />;
    const page = { component: 'Page', props: { errors: {} }, url: '/start?tab=all', version: null };
    const el = document.body.appendChild(document.createElement('div'));
    el.id = 'app';
    await createInertiaApp({
        page: page as never,
        resolve: () => Page as never,
        setup: ({ App, props }) => {
            render(
                <InertiaAdapter.EasyUIProvider>
                    <App {...props} />
                </InertiaAdapter.EasyUIProvider>,
                { container: el },
            );
        },
    });
    expect(screen.getByRole('status')).toHaveTextContent('/start?tab=all');
    await userEvent.click(screen.getByRole('link', { name: 'Members' }));
    expect(String(visit.mock.lastCall?.[0])).toContain('/members?role=admin');
    await userEvent.click(screen.getByRole('button', { name: 'Billing' }));
    expect(visit.mock.lastCall?.[0]).toBe('/billing');
});

test('the provider sets the language of numbers', () => {
    render(
        <InertiaAdapter.EasyUIProvider locale="de-DE">
            <Pager page={1} pageSize={10} total={12345} onPageChange={() => {}} />
        </InertiaAdapter.EasyUIProvider>,
    );
    expect(screen.getByText(/12\.345/)).toBeInTheDocument();
});
