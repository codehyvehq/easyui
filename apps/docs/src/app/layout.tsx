import {
    AppHeader,
    AppShell,
    EntityTile,
    NavCommandPalette,
    type NavGroup,
    NavRail,
    SegmentedControl,
    SegmentedControlItem,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    THEMES,
} from 'easyuikit';
import {
    BookOpenIcon,
    ComponentIcon,
    LayoutTemplateIcon,
    type LucideIcon,
    MonitorIcon,
    MoonIcon,
    PaletteIcon,
    PuzzleIcon,
    SunIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router';

import { type CatalogSection, sections } from '../catalog.ts';
import { setTheme, useTheme } from './theme.ts';

const icons: Record<string, LucideIcon> = {
    foundations: PaletteIcon,
    components: ComponentIcon,
    patterns: PuzzleIcon,
    blocks: LayoutTemplateIcon,
};

const top: NavGroup = {
    items: [
        { href: '/', label: 'Getting started', icon: BookOpenIcon },
        ...sections.map(({ name, slug }) => ({ href: `/${slug}`, label: name, icon: icons[slug] })),
    ],
};

const groupsOf = (section: CatalogSection): ReadonlyArray<NavGroup> =>
    section.groups.map(({ name, entries }) => ({
        label: name,
        items: entries.map((entry) => ({ href: `/${section.slug}/${entry.slug}`, label: entry.name })),
    }));

/** Everything there is to find, each group with its section, as two sections can name a group alike. */
const found = [
    { heading: 'Guides', items: top.items },
    ...sections.flatMap((section) =>
        groupsOf(section).map(({ label, items }) => ({
            heading: label === section.name ? section.name : `${section.name}: ${label}`,
            items,
        })),
    ),
];

const themeLooks = {
    light: { label: 'Light', Icon: SunIcon },
    dark: { label: 'Dark', Icon: MoonIcon },
    system: { label: 'Same as the device', Icon: MonitorIcon },
};

function ThemeControl() {
    const { theme } = useTheme();

    return (
        <SegmentedControl
            size="sm"
            aria-label="Theme"
            value={theme}
            onValueChange={(value) => setTheme(value as typeof theme)}
        >
            {THEMES.map((name) => {
                const { label, Icon } = themeLooks[name];
                return (
                    <SegmentedControlItem key={name} value={name} aria-label={label} title={label}>
                        <Icon aria-hidden strokeWidth={1.75} />
                    </SegmentedControlItem>
                );
            })}
        </SegmentedControl>
    );
}

export function Layout() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [isSearching, setIsSearching] = useState(false);
    const section = sections.find(({ slug }) => slug === pathname.split('/')[1]);
    const here = section?.groups.flatMap(({ entries }) => entries).find(({ slug }) => pathname.endsWith(`/${slug}`));

    // Only the page scrolls, not the window, so the browser does not go back to the top by itself.
    useEffect(() => {
        document.getElementById('content')?.scrollTo(0, 0);
    }, [pathname]);

    return (
        <AppShell
            rail={
                <NavRail
                    header={
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton size="lg" asChild>
                                    <Link to="/">
                                        <EntityTile shape="square" name="Easy UI Kit" decorative />
                                        <span className="font-medium">Easy UI Kit</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    }
                    groups={section ? [top, ...groupsOf(section)] : [top]}
                    currentPath={pathname}
                    onSearch={() => setIsSearching(true)}
                />
            }
            header={
                <AppHeader
                    trail={[
                        ...(section ? [{ label: section.name, href: here ? `/${section.slug}` : null }] : []),
                        ...(here ? [{ label: here.name, href: null }] : []),
                        ...(section ? [] : [{ label: 'Getting started', href: null }]),
                    ]}
                    actions={<ThemeControl />}
                />
            }
        >
            <Outlet />
            <NavCommandPalette
                open={isSearching}
                onOpenChange={setIsSearching}
                placeholder="Search components"
                empty="No components match."
                groups={found}
                onSelect={(href) => void navigate(href)}
            />
        </AppShell>
    );
}
