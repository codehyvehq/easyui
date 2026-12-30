import type * as React from 'react';

/** A lucide-style icon component, as the rail, settings menu and command palette draw it. */
type NavIcon = React.ComponentType<{
    className?: string;
    strokeWidth?: number;
}>;

/**
 * One menu row, page tab or sub-view. A sidebar row can carry its module's `tabs`; a tab can carry
 * `views`, drawn as a segmented row under the tabs.
 */
type NavItem = {
    /** Where it opens. {@link filterNav} points a row with tabs at its first visible tab. */
    href: string;
    label: string;
    /** Required on sidebar rows, optional on tabs and views. */
    icon?: NavIcon;
    /**
     * Shown only to someone holding this permission key, or every key listed (see
     * {@link filterNav}).
     */
    permission?: string | ReadonlyArray<string>;
    /** An entitlement flag; checked only when {@link filterNav} is given the features. */
    feature?: string;
    /**
     * The module it belongs to, as `key` or `key:mode`, or a list of which any one will do; checked
     * only when {@link filterNav} is given the modules.
     */
    module?: string | ReadonlyArray<string>;
    /** An app-computed condition; `false` hides it. */
    when?: boolean;
    /** A waiting count; 0 or none shows nothing. A row with tabs shows the sum of its tabs'. */
    badge?: number;
    /** What the count counts, for screen readers: `new` is read as "Messages, 3 new". */
    badgeLabel?: string;
    /** What is in it, for the search: shown under its name there, and searched too. */
    about?: string;
    /** Extra path prefixes that make it active, such as a detail page under another path. */
    match?: ReadonlyArray<string>;
    /** A module's page tabs, or a record's detail tabs. */
    tabs?: ReadonlyArray<NavItem>;
    /** A tab's sub-views. */
    views?: ReadonlyArray<NavItem>;
};

/** A run of rows under an optional heading. An empty group is not drawn. */
type NavGroup = {
    label?: string;
    items: ReadonlyArray<NavItem>;
};

/** One breadcrumb entry; the current page has no link. */
type Crumb = { label: string; href: string | null };

/**
 * What the viewer may see: their permission keys, the plan's features when known, and the
 * organization's switched-on modules (each key to its mode, or "on") when known.
 */
type NavAccess = {
    permissions: ReadonlyArray<string>;
    features?: ReadonlyArray<string>;
    modules?: Readonly<Record<string, string>>;
};

/** Whether `gate` (`key` or `key:mode`) is on in `modules`. */
function moduleOn(modules: Readonly<Record<string, string>>, gate: string): boolean {
    const [key = '', mode] = gate.split(':');
    const current = modules[key];
    return current !== undefined && (mode === undefined || current === mode);
}

/** The path part of a URL, without its query string or hash. */
function pathOf(url: string): string {
    return url.split(/[?#]/)[0] || '/';
}

/**
 * How well `href` matches `url`, or -1 when it doesn't: the length of its path when that path is
 * the URL's or a parent of it. An href with a query string matches only when the URL carries every
 * one of its parameters, and then beats the same path without one.
 */
function hrefScore(url: string, href: string): number {
    const path = pathOf(url);
    const [hrefPath = '', hrefQuery] = href.split('?');
    if (path !== hrefPath && !path.startsWith(`${hrefPath}/`)) return -1;
    if (!hrefQuery) return hrefPath.length;

    const wanted = new URLSearchParams(hrefQuery);
    const actual = new URLSearchParams(url.split('?')[1]?.split('#')[0] ?? '');
    for (const [key, value] of wanted) if (actual.get(key) !== value) return -1;

    return hrefPath.length + 0.5;
}

/** The best score of an item, its `match` prefixes, and everything under it. */
function itemScore(url: string, item: Pick<NavItem, 'href' | 'match' | 'tabs' | 'views'>): number {
    return Math.max(
        hrefScore(url, item.href),
        ...(item.match ?? []).map((prefix) => hrefScore(url, prefix)),
        ...(item.tabs ?? []).map((tab) => itemScore(url, tab)),
        ...(item.views ?? []).map((view) => itemScore(url, view)),
    );
}

/**
 * The item the current page belongs to: the one whose href, `match` prefixes, tabs or views match
 * `url` most closely (the longest path wins). Pass the full URL so a query-string tab can win.
 */
function activeItem<T extends Pick<NavItem, 'href' | 'match' | 'tabs' | 'views'>>(
    url: string,
    items: ReadonlyArray<T>,
): T | undefined {
    let best: T | undefined;
    let bestScore = -1;
    for (const item of items) {
        const score = itemScore(url, item);
        if (score > bestScore) {
            best = item;
            bestScore = score;
        }
    }
    return best;
}

/**
 * Picks the row the current page belongs to: the href that is the longest prefix of `path`, so
 * `/acme/settings/members/3` lights up Members while `/acme/settings/billing` stays distinct.
 */
function activeHref(path: string, hrefs: ReadonlyArray<string>): string | undefined {
    return activeItem(
        path,
        hrefs.map((href) => ({ href })),
    )?.href;
}

/** Every row of `groups`, in order. */
function navItems(groups: ReadonlyArray<NavGroup>): Array<NavItem> {
    return groups.flatMap((group) => group.items);
}

/**
 * Keeps what the viewer may see. A row, tab or view goes when its permission is not held (a list
 * needs every key), its feature is off (checked only when `features` is given), its module is off
 * (checked only when `modules` is given; a list needs any one) or its `when` is false; a tab left
 * without views and a row left without tabs go too, then empty groups. A row opens its first
 * visible tab, a tab its first visible view, and a row's badge is its tabs' sum. Pass the
 * permission keys alone where features and modules don't apply.
 */
function filterNav(groups: ReadonlyArray<NavGroup>, access: ReadonlyArray<string> | NavAccess): Array<NavGroup> {
    const { permissions, features, modules }: NavAccess = isAccess(access) ? access : { permissions: access };
    const holds = (item: NavItem) =>
        item.when !== false &&
        (item.permission === undefined ||
            (typeof item.permission === 'string'
                ? permissions.includes(item.permission)
                : item.permission.every((key) => permissions.includes(key)))) &&
        (item.feature === undefined || features === undefined || features.includes(item.feature)) &&
        (item.module === undefined ||
            modules === undefined ||
            (typeof item.module === 'string'
                ? moduleOn(modules, item.module)
                : item.module.some((gate) => moduleOn(modules, gate))));

    const keep = (item: NavItem): NavItem | null => {
        if (!holds(item)) return null;
        const views = item.views && item.views.map(keep).filter((view) => view !== null);
        const tabs = item.tabs && item.tabs.map(keep).filter((tab) => tab !== null);
        if ((views && views.length === 0) || (tabs && tabs.length === 0)) return null;

        const first = views?.[0] ?? tabs?.[0];
        const sum = tabs?.reduce((total, tab) => total + (tab.badge ?? 0), 0);
        return {
            ...item,
            href: first ? first.href : item.href,
            badge: item.badge ?? (sum ? sum : undefined),
            ...(views && { views }),
            ...(tabs && { tabs }),
        };
    };

    return groups
        .map((group) => ({
            label: group.label,
            items: group.items.map(keep).filter((item) => item !== null),
        }))
        .filter((group) => group.items.length > 0);
}

function isAccess(access: ReadonlyArray<string> | NavAccess): access is NavAccess {
    return !Array.isArray(access);
}

/** The items with each href once, keeping the first; a screen can sit in two menus. */
function uniqueByHref<T extends { href: string }>(items: ReadonlyArray<T>): Array<T> {
    const seen = new Set<string>();
    return items.filter((item) => !seen.has(item.href) && Boolean(seen.add(item.href)));
}

/**
 * The breadcrumb for `url`: the row it belongs to (linked when the page is below it), then the
 * row's active tab when that isn't the row's first, after an optional `root` such as "Settings".
 * `fallback` names the page when no row matches.
 */
function breadcrumbTrail(url: string, items: ReadonlyArray<NavItem>, fallback: string, root?: Crumb): Array<Crumb> {
    const path = pathOf(url);
    const item = activeItem(url, items);
    const link = (entry: NavItem): Crumb => ({
        label: entry.label,
        href: path === pathOf(entry.href) ? null : entry.href,
    });

    const own: Array<Crumb> = item ? [link(item)] : [{ label: fallback, href: null }];
    const tab = item?.tabs ? activeItem(url, item.tabs) : undefined;
    if (item && tab && tab.href !== item.href) own.push(link(tab));

    if (!root) return own;
    return [{ ...root, href: root.href === path ? null : root.href }, ...own];
}

export { activeHref, activeItem, breadcrumbTrail, filterNav, navItems, pathOf, uniqueByHref };
export type { Crumb, NavAccess, NavGroup, NavIcon, NavItem };
