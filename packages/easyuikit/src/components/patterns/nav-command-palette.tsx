'use client';

import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command.js';
import { useHotkey } from '../../hooks/use-hotkey.js';
import type { NavItem } from '../../lib/navigation.js';

/** One row of the palette: a page of a menu, a record, or an action. */
type PaletteItem = Omit<NavItem, 'href'> & {
    /** Names the row, and is where it opens. */
    href: string;
    /** Runs instead of opening `href`. */
    onSelect?: () => void;
};

type PaletteGroup = {
    heading: string;
    items: ReadonlyArray<PaletteItem>;
    /** The items are the answer to what is typed now, so all of them show. */
    matched?: boolean;
};

type NavCommandPaletteProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** What can be found, under headings: e.g. "Go to" (the rail) and "Settings". */
    groups: ReadonlyArray<PaletteGroup>;
    /** Called with the chosen row's href after the palette closes; navigate there. */
    onSelect: (href: string) => void;
    /** Toggles the palette. Defaults to `"mod+k"`; pass `null` to bind none. */
    hotkey?: string | null;
    /** Defaults to "Search pages". */
    placeholder?: string;
    /** Shown when nothing matches. Defaults to "No pages match." */
    empty?: string;
    /** Called with what is typed, to load more groups. */
    onSearchChange?: (search: string) => void;
    /** More groups are on their way. */
    loading?: boolean;
    /** A line under the results, such as why some are missing. */
    note?: string;
};

/**
 * A command palette over the app's menus. Destinations come from the menus, already filtered for
 * the viewer, so a screen added to a menu is findable here and one the viewer can't open is not.
 * It can also hold records that a server finds, and actions. ⌘K / Ctrl+K toggles it.
 */
function NavCommandPalette({
    open,
    onOpenChange,
    groups,
    onSelect,
    hotkey = 'mod+k',
    placeholder = 'Search pages',
    empty = 'No pages match.',
    onSearchChange,
    loading = false,
    note,
}: NavCommandPaletteProps) {
    useHotkey(hotkey ?? '', () => onOpenChange(!open), hotkey !== null);

    return (
        <CommandDialog
            open={open}
            onOpenChange={onOpenChange}
            title="Search"
            description="Type to search. Enter opens the marked row."
            commandProps={{ onSearchChange }}
        >
            <CommandInput placeholder={placeholder} aria-label={placeholder} loading={loading} />
            <CommandList>
                <CommandEmpty>{loading ? 'Searching…' : empty}</CommandEmpty>
                {groups
                    .filter((group) => group.items.length > 0)
                    .map((group) => (
                        <CommandGroup key={group.heading} heading={group.heading}>
                            {destinations(group.items).map((item) => (
                                <CommandItem
                                    key={item.href}
                                    value={[group.heading, item.label, item.about].filter(Boolean).join(' ')}
                                    forceMount={group.matched}
                                    onSelect={() => {
                                        onOpenChange(false);
                                        if (item.onSelect) item.onSelect();
                                        else onSelect(item.href);
                                    }}
                                    className={item.about ? 'h-auto min-h-8 py-1.5' : undefined}
                                >
                                    {item.icon ? <item.icon strokeWidth={1.75} /> : null}
                                    {item.about ? (
                                        <span className="flex min-w-0 flex-col">
                                            <span className="truncate">{item.label}</span>
                                            <span className="truncate text-meta text-ink-3">{item.about}</span>
                                        </span>
                                    ) : (
                                        item.label
                                    )}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
            </CommandList>
            {note ? (
                <p role="status" className="border-t border-line-2 px-3 py-2 text-description text-ink-3">
                    {note}
                </p>
            ) : null}
        </CommandDialog>
    );
}

/**
 * Each row, or for a row with page tabs each tab as "Module › Tab" with the row's icon. A tab named
 * like its row is the row.
 */
function destinations(items: ReadonlyArray<PaletteItem>): Array<PaletteItem> {
    return items.flatMap<PaletteItem>((item) =>
        item.tabs && item.tabs.length > 1
            ? item.tabs.map((tab) => ({
                  ...tab,
                  label: tab.label === item.label ? item.label : `${item.label} › ${tab.label}`,
                  icon: tab.icon ?? item.icon,
              }))
            : [item],
    );
}

export { NavCommandPalette };
export type { NavCommandPaletteProps, PaletteGroup, PaletteItem };
