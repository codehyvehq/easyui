import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, test } from 'vitest';

import { activeHref, AppLink, applyTheme, Button, cn, filterNav, LinkProvider, parseTheme } from '../src/index.js';

afterEach(() => {
    delete document.documentElement.dataset.theme;
    document.documentElement.className = '';
});

describe('cn', () => {
    test('keeps a type size and a text color side by side', () => {
        expect(cn('text-page-title', 'text-ink')).toBe('text-page-title text-ink');
    });

    test('lets the last class of a kind win, also for the names of the theme', () => {
        expect(cn('text-body h-control-md', 'text-meta h-control-lg')).toBe('text-meta h-control-lg');
    });
});

describe('themes', () => {
    test('dark sets both the attribute and the class', () => {
        applyTheme('dark');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
        expect(document.documentElement).toHaveClass('dark');
        applyTheme('light');
        expect(document.documentElement).not.toHaveClass('dark');
    });

    test('an unknown value falls back to light', () => {
        expect(parseTheme('purple')).toBe('light');
    });
});

test('links go through the link of the router', () => {
    render(
        <LinkProvider component={({ href, ...props }) => <a data-router href={href} {...props} />}>
            <AppLink href="/members">Members</AppLink>
        </LinkProvider>,
    );
    expect(screen.getByRole('link', { name: 'Members' })).toHaveAttribute('data-router');
});

test('the page nearest to the address is the active one', () => {
    expect(activeHref('/settings/members/4', ['/settings', '/settings/members', '/files'])).toBe('/settings/members');
});

test('a menu leaves out what the viewer may not open', () => {
    const groups = [
        {
            items: [
                { href: '/', label: 'Overview' },
                { href: '/billing', label: 'Billing', permission: 'billing.view' },
            ],
        },
    ];
    expect(filterNav(groups, []).flatMap((group) => group.items.map((item) => item.label))).toEqual(['Overview']);
});

test('components render on a server', () => {
    expect(renderToString(<Button>Save</Button>)).toContain('Save');
});
