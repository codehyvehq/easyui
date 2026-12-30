import {
    AppLink,
    BrandMark,
    Button,
    cn,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
    Kbd,
    NavRailGroups,
    Sheet,
    SheetBody,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SidebarProvider,
    THEMES,
} from 'easyuikit';
import { CommandIcon, MenuIcon, MonitorIcon, MoonIcon, SearchIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router';

import { mainLinks, menuFor } from './docs-nav.ts';
import { setTheme, useTheme } from './theme.ts';

const themeLooks = {
    light: { label: 'Light', Icon: SunIcon },
    dark: { label: 'Dark', Icon: MoonIcon },
    system: { label: 'Same as the device', Icon: MonitorIcon },
};

function ThemeMenu() {
    const { theme, dark } = useTheme();
    const Icon = dark ? MoonIcon : SunIcon;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Theme">
                    <Icon aria-hidden strokeWidth={1.75} />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as typeof theme)}>
                    {THEMES.map((name) => {
                        const { label, Icon } = themeLooks[name];
                        return (
                            <DropdownMenuRadioItem key={name} value={name}>
                                <Icon aria-hidden strokeWidth={1.75} />
                                {label}
                            </DropdownMenuRadioItem>
                        );
                    })}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

/** On a phone: the links of the bar, then the menu of the page. */
function PhoneMenu() {
    const { pathname } = useLocation();
    const [openAt, setOpenAt] = useState<string>();
    const hasMenu = pathname !== '/' && !pathname.startsWith('/blocks');

    return (
        // Going to another page closes it.
        <Sheet open={openAt === pathname} onOpenChange={(open) => setOpenAt(open ? pathname : undefined)}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-2 lg:hidden">
                    <MenuIcon aria-hidden strokeWidth={1.75} />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="lg:hidden">
                <SheetHeader>
                    <SheetTitle>Easy UI Kit</SheetTitle>
                </SheetHeader>
                <SheetBody className="px-2">
                    <SidebarProvider className="min-h-0 flex-col">
                        <NavRailGroups
                            groups={[
                                { items: mainLinks.map(({ href, label }) => ({ href, label })) },
                                ...(hasMenu ? menuFor(pathname) : []),
                            ]}
                            currentPath={pathname}
                        />
                    </SidebarProvider>
                </SheetBody>
            </SheetContent>
        </Sheet>
    );
}

export function TopBar({ onSearch }: { onSearch: () => void }) {
    const { pathname } = useLocation();

    return (
        <header data-top-bar className="sticky top-0 z-header border-b border-line bg-canvas">
            <a
                href="#content"
                className="sr-only rounded-control bg-surface px-3 py-2 font-medium shadow-md focus:not-sr-only focus:absolute focus:top-2 focus:left-3"
            >
                Skip to content
            </a>
            <div className="mx-auto flex h-14 max-w-wide items-center gap-2 px-4 md:px-6">
                <PhoneMenu />
                <AppLink href="/" className="mr-4 flex items-center gap-2 rounded-control font-medium text-ink">
                    <BrandMark name="Easy UI Kit" decorative className="size-6" />
                    Easy UI Kit
                </AppLink>
                <nav aria-label="Main" className="hidden lg:block">
                    <ul className="flex items-center gap-1">
                        {mainLinks.map(({ href, label, isAt }) => (
                            <li key={href}>
                                <AppLink
                                    href={href}
                                    aria-current={isAt(pathname) ? 'page' : undefined}
                                    className="flex h-control-md items-center rounded-control px-3 font-medium text-ink-3 transition-colors duration-fast ease-standard hover:bg-hover hover:text-ink aria-[current=page]:text-ink"
                                >
                                    {label}
                                </AppLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="ml-auto flex items-center gap-1">
                    <Button
                        variant="outline"
                        aria-keyshortcuts="Meta+K Control+K"
                        onClick={onSearch}
                        className={cn('hidden w-60 justify-start text-ink-3 sm:flex')}
                    >
                        <SearchIcon aria-hidden strokeWidth={1.75} />
                        <span className="flex-1 text-left font-normal">Search the docs</span>
                        <Kbd aria-hidden>
                            <CommandIcon className="size-2.5" strokeWidth={2} />K
                        </Kbd>
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Search" onClick={onSearch} className="sm:hidden">
                        <SearchIcon aria-hidden strokeWidth={1.75} />
                    </Button>
                    <ThemeMenu />
                </div>
            </div>
        </header>
    );
}
