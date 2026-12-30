import { followSystemTheme, LinkProvider } from '@codehyve/easyui';
import { type ComponentProps, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Link, type LoaderFunctionArgs, redirect, RouterProvider } from 'react-router';

import { BlockPage } from './app/block-page.tsx';
import { BlocksPage } from './app/blocks-page.tsx';
import { ComponentPage } from './app/component-page.tsx';
import { DocsLayout } from './app/docs-layout.tsx';
import { GuidePage } from './app/guide-page.tsx';
import { idOf } from './app/headings.ts';
import { HomePage } from './app/home/home-page.tsx';
import { SectionPage } from './app/section-page.tsx';
import { Site } from './app/site.tsx';
import { startTheme } from './app/theme.ts';
import { catalog, sections } from './catalog.ts';
import { findEntry, loadGuide, loadPage } from './examples.ts';
import { guides } from './guides.ts';
import './styles.css';

const RouterLink = ({ href, ...props }: ComponentProps<'a'> & { href: string }) => <Link to={href} {...props} />;

/** The page of an entry. One under the wrong section leads to the right one. */
const entryLoader =
    (section: string) =>
    ({ params }: LoaderFunctionArgs) => {
        const entry = findEntry(params.slug);
        if (!entry) return redirect(`/${section}`);
        return entry.section.slug === section ? loadPage(entry) : redirect(entry.href);
    };

async function blocksLoader({ request }: LoaderFunctionArgs) {
    const { groups } = sections.find(({ slug }) => slug === 'blocks')!;
    const asked = new URL(request.url).searchParams.get('group');
    const group = (groups.find(({ name }) => idOf(name) === asked) ?? groups[0])!.name;
    const entries = catalog.filter((entry) => entry.section.slug === 'blocks' && entry.group === group);
    return { group, pages: await Promise.all(entries.map(loadPage)) };
}

const router = createBrowserRouter([
    {
        element: <Site />,
        HydrateFallback: () => null,
        children: [
            { path: '/', element: <HomePage /> },
            { path: '/blocks', element: <BlocksPage />, loader: blocksLoader },
            { path: '/blocks/:slug', element: <BlockPage />, loader: entryLoader('blocks') },
            {
                element: <DocsLayout />,
                children: [
                    ...guides.map((guide) => ({
                        path: guide.href,
                        element: <GuidePage guide={guide} />,
                        loader: () => loadGuide(guide.slug),
                    })),
                    ...sections
                        .filter(({ slug }) => slug === 'components' || slug === 'patterns')
                        .map((section) => ({ path: `/${section.slug}`, element: <SectionPage section={section} /> })),
                    ...sections
                        .filter(({ slug }) => slug !== 'blocks')
                        .map(({ slug }) => ({
                            path: `/${slug}/:slug`,
                            element: <ComponentPage />,
                            loader: entryLoader(slug),
                        })),
                ],
            },
            { path: '*', loader: () => redirect('/') },
        ],
    },
]);

startTheme();
followSystemTheme();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <LinkProvider component={RouterLink}>
            <RouterProvider router={router} />
        </LinkProvider>
    </StrictMode>,
);
