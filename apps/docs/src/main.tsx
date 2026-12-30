import { followSystemTheme, LinkProvider } from 'easyuikit';
import { type ComponentProps, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Link, Navigate, RouterProvider } from 'react-router';

import { ComponentPage } from './app/component-page.tsx';
import { GuidePage } from './app/guide-page.tsx';
import { Layout } from './app/layout.tsx';
import { SectionPage } from './app/section-page.tsx';
import { startTheme } from './app/theme.ts';
import { sections } from './catalog.ts';
import './styles.css';

const RouterLink = ({ href, ...props }: ComponentProps<'a'> & { href: string }) => <Link to={href} {...props} />;

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: '/',
                element: (
                    <GuidePage
                        slug="getting-started"
                        title="Getting started"
                        description="React components, tokens and page patterns for SaaS products."
                    />
                ),
            },
            {
                path: '/foundations',
                element: (
                    <GuidePage
                        slug="foundations"
                        title="Foundations"
                        description="How to write, color, space and arrange a screen."
                    />
                ),
            },
            ...sections
                .filter(({ slug }) => slug !== 'foundations')
                .map((section) => ({ path: `/${section.slug}`, element: <SectionPage section={section} /> })),
            ...sections.map(({ slug }) => ({ path: `/${slug}/:slug`, element: <ComponentPage /> })),
            { path: '*', element: <Navigate to="/" replace /> },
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
