import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import {
    AppLink,
    BreadcrumbLink,
    LinkProvider,
    LinkTab,
    LinkTabs,
    PaginationLink,
    SettingsNavItem,
    SidebarMenuSubButton,
    UnderlineNav,
    UnderlineNavLink,
} from '../src/index.js';

const RouterLink = ({ href, ...props }: React.ComponentProps<'a'> & { href: string }) => (
    <a data-router href={href} {...props} />
);

test('every part that draws a link uses the link of the router', () => {
    render(
        <LinkProvider component={RouterLink}>
            <BreadcrumbLink href="/a">Breadcrumb</BreadcrumbLink>
            <PaginationLink href="/b">Page</PaginationLink>
            <LinkTabs aria-label="Views">
                <LinkTab href="/c">Tab</LinkTab>
            </LinkTabs>
            <UnderlineNav aria-label="Parts">
                <UnderlineNavLink href="/d">Part</UnderlineNavLink>
            </UnderlineNav>
            <SidebarMenuSubButton href="/e">Row</SidebarMenuSubButton>
            <SettingsNavItem href="/f">Setting</SettingsNavItem>
        </LinkProvider>,
    );
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(6);
    for (const link of links) expect(link).toHaveAttribute('data-router');
});

test.each([
    ['https://example.com/docs'],
    ['//example.com/docs'],
    ['mailto:help@example.com'],
    ['tel:+4712345678'],
    ['#content'],
])('%s is left to the browser', (href) => {
    render(
        <LinkProvider component={RouterLink}>
            <AppLink href={href}>Go</AppLink>
        </LinkProvider>,
    );
    expect(screen.getByRole('link')).not.toHaveAttribute('data-router');
});

test('a download and a new tab are left to the browser', () => {
    render(
        <LinkProvider component={RouterLink}>
            <AppLink href="/invoice.pdf" download>
                Download
            </AppLink>
            <AppLink href="/report" target="_blank">
                Open
            </AppLink>
            <AppLink href="/report" target="_self">
                Same tab
            </AppLink>
        </LinkProvider>,
    );
    expect(screen.getByRole('link', { name: 'Download' })).not.toHaveAttribute('data-router');
    expect(screen.getByRole('link', { name: 'Open' })).not.toHaveAttribute('data-router');
    expect(screen.getByRole('link', { name: 'Same tab' })).toHaveAttribute('data-router');
});
