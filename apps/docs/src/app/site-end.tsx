import { BrandLogo, SiteFooter } from 'easyuikit';

import { guides } from '../guides.ts';

/** The foot of the wide pages. */
export const SiteEnd = () => (
    <SiteFooter
        brand={<BrandLogo name="Easy UI Kit" className="h-6 text-lead sm:h-6 sm:text-lead" />}
        description="React components, patterns and whole pages for the software people work in all day."
        groups={[
            { title: 'Docs', links: guides.map(({ href, name }) => ({ href, label: name })) },
            {
                title: 'Library',
                links: [
                    { href: '/components', label: 'Components' },
                    { href: '/patterns', label: 'Patterns' },
                    { href: '/blocks', label: 'Blocks' },
                ],
            },
            {
                title: 'Look closer',
                links: [
                    { href: '/components/data-table', label: 'Data table' },
                    { href: '/components/line-chart', label: 'Charts' },
                    { href: '/patterns/app-shell', label: 'App shell' },
                    { href: '/blocks/sign-in-page', label: 'Sign-in page' },
                ],
            },
        ]}
        legal="Easy UI Kit is open source, under the MIT license."
    />
);
