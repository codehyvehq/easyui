'use client';

import * as React from 'react';
import { SearchIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Spinner } from './spinner.js';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './dialog.js';

/* -------------------------------------------------------------------------- */
/* Filtering                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Default match: every word of the query must appear in the item's value or keywords, in any
 * order, ignoring case and accents. Returns 1 for a match and 0 otherwise.
 */
function defaultCommandFilter(value: string, search: string, keywords: Array<string> = []) {
    const haystack = normalize([value, ...keywords].join(' '));
    const words = normalize(search).split(/\s+/).filter(Boolean);
    return words.every((word) => haystack.includes(word)) ? 1 : 0;
}

function normalize(text: string) {
    return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/* -------------------------------------------------------------------------- */
/* Context                                                                     */
/* -------------------------------------------------------------------------- */

type ItemRecord = {
    value: string;
    keywords: Array<string>;
    groupId?: string;
    forceMount: boolean;
    disabled: boolean;
    onSelect?: (value: string) => void;
};

type CommandContextValue = {
    search: string;
    setSearch: (search: string) => void;
    activeId: string | null;
    setActiveId: (id: string | null) => void;
    listId: string;
    register: (id: string, record: ItemRecord) => () => void;
    isVisible: (id: string) => boolean;
    isGroupVisible: (groupId: string) => boolean;
    visibleCount: number;
    select: (id: string) => void;
};

const CommandContext = React.createContext<CommandContextValue | null>(null);
const GroupContext = React.createContext<string | undefined>(undefined);

function useCommand(part: string) {
    const ctx = React.useContext(CommandContext);
    if (!ctx) throw new Error(`<${part}> must be used inside <Command>.`);
    return ctx;
}

const ITEM_SELECTOR = '[data-slot="command-item"]:not([hidden]):not([data-disabled="true"])';

/* -------------------------------------------------------------------------- */
/* Root                                                                        */
/* -------------------------------------------------------------------------- */

type CommandProps = Omit<React.ComponentProps<'div'>, 'onSelect'> & {
    /** The query, when controlled. {@link CommandInput} writes to it. */
    search?: string;
    /** The query at first, when uncontrolled. */
    defaultSearch?: string;
    /** Called on every keystroke in {@link CommandInput}. */
    onSearchChange?: (search: string) => void;
    /** Set `false` when the parent filters (e.g. a server search); every item then shows. */
    shouldFilter?: boolean;
    /** Custom matcher; return 0 to hide an item. Defaults to {@link defaultCommandFilter}. */
    filter?: (value: string, search: string, keywords?: Array<string>) => number;
    /** Wrap from the last item to the first with the arrow keys. Defaults to `true`. */
    loop?: boolean;
};

/**
 * A searchable list of actions or options: the base of the command palette, combobox and
 * multi-select. It filters its {@link CommandItem}s by the query, moves the highlight with the
 * arrow keys, Home and End, and runs the highlighted item on Enter.
 */
function Command({
    className,
    search: searchProp,
    defaultSearch = '',
    onSearchChange,
    shouldFilter = true,
    filter = defaultCommandFilter,
    loop = true,
    onKeyDown,
    children,
    ...props
}: CommandProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const listId = React.useId();
    const [innerSearch, setInnerSearch] = React.useState(defaultSearch);
    const search = searchProp ?? innerSearch;
    const [activeId, setActiveId] = React.useState<string | null>(null);

    const items = React.useRef(new Map<string, ItemRecord>());
    const [version, setVersion] = React.useState(0);

    const setSearch = React.useCallback(
        (next: string) => {
            if (searchProp === undefined) setInnerSearch(next);
            onSearchChange?.(next);
        },
        [searchProp, onSearchChange],
    );

    const register = React.useCallback((id: string, record: ItemRecord) => {
        items.current.set(id, record);
        setVersion((v) => v + 1);
        return () => {
            items.current.delete(id);
            setVersion((v) => v + 1);
        };
    }, []);

    // Which items and groups match the query. Recomputed when the query or the item set changes.
    const { visible, groups, count } = React.useMemo(() => {
        void version;
        const visible = new Set<string>();
        const groups = new Set<string>();
        const query = search.trim();
        for (const [id, item] of items.current) {
            const match = item.forceMount || !shouldFilter || !query || filter(item.value, query, item.keywords) > 0;
            if (!match) continue;
            visible.add(id);
            if (item.groupId) groups.add(item.groupId);
        }
        return { visible, groups, count: visible.size };
    }, [search, shouldFilter, filter, version]);

    const getItems = React.useCallback(
        () => Array.from(rootRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? []),
        [],
    );

    // Keep a highlighted item: the first match after the query changes, or when it disappears.
    React.useLayoutEffect(() => {
        const nodes = getItems();
        if (!nodes.length) {
            if (activeId !== null) setActiveId(null);
            return;
        }
        if (!activeId || !nodes.some((n) => n.id === activeId)) setActiveId(nodes[0]!.id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible, getItems]);

    React.useLayoutEffect(() => {
        const nodes = getItems();
        const first = nodes[0];
        if (first) setActiveId(first.id);
        rootRef.current?.querySelector<HTMLElement>('[data-slot="command-list"]')?.scrollTo({ top: 0 });
    }, [search, getItems]);

    React.useEffect(() => {
        if (!activeId) return;
        document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' });
    }, [activeId]);

    const select = React.useCallback((id: string) => {
        const item = items.current.get(id);
        if (!item || item.disabled) return;
        item.onSelect?.(item.value);
    }, []);

    const move = (delta: number | 'first' | 'last') => {
        const nodes = getItems();
        if (!nodes.length) return;
        const index = nodes.findIndex((n) => n.id === activeId);
        let next: number;
        if (delta === 'first') next = 0;
        else if (delta === 'last') next = nodes.length - 1;
        else if (index === -1) next = delta > 0 ? 0 : nodes.length - 1;
        else {
            next = index + delta;
            if (loop) next = (next + nodes.length) % nodes.length;
            else next = Math.max(0, Math.min(nodes.length - 1, next));
        }
        setActiveId(nodes[next]!.id);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.nativeEvent.isComposing) return;
        const ctrl = event.ctrlKey && !event.metaKey && !event.altKey;
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                move(event.metaKey ? 'last' : 1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                move(event.metaKey ? 'first' : -1);
                break;
            case 'n':
                if (ctrl) {
                    event.preventDefault();
                    move(1);
                }
                break;
            case 'p':
                if (ctrl) {
                    event.preventDefault();
                    move(-1);
                }
                break;
            case 'Home':
                if (event.target instanceof HTMLInputElement) break;
                event.preventDefault();
                move('first');
                break;
            case 'End':
                if (event.target instanceof HTMLInputElement) break;
                event.preventDefault();
                move('last');
                break;
            case 'Enter':
                if (activeId) {
                    event.preventDefault();
                    select(activeId);
                }
                break;
        }
    };

    const ctx: CommandContextValue = {
        search,
        setSearch,
        activeId,
        setActiveId,
        listId,
        register,
        isVisible: (id) => visible.has(id),
        isGroupVisible: (groupId) => groups.has(groupId),
        visibleCount: count,
        select,
    };

    return (
        <CommandContext.Provider value={ctx}>
            <div
                ref={rootRef}
                data-slot="command"
                onKeyDown={handleKeyDown}
                className={cn(
                    'flex size-full flex-col overflow-hidden rounded-lg bg-popover text-body text-popover-foreground',
                    className,
                )}
                {...props}
            >
                {children}
            </div>
        </CommandContext.Provider>
    );
}

/* -------------------------------------------------------------------------- */
/* Parts                                                                       */
/* -------------------------------------------------------------------------- */

type CommandInputProps = Omit<React.ComponentProps<'input'>, 'value' | 'onChange' | 'type'> & {
    /** The query, when controlled here instead of on {@link Command}. */
    value?: string;
    /** Called on every keystroke. */
    onValueChange?: (value: string) => void;
    /** Show a spinner in place of the search icon, e.g. while results load. */
    loading?: boolean;
};

/** The search field at the top. It drives the filter and owns keyboard focus. */
function CommandInput({ className, value, onValueChange, loading = false, ...props }: CommandInputProps) {
    const ctx = useCommand('CommandInput');
    const { setSearch } = ctx;

    React.useEffect(() => {
        if (value !== undefined) setSearch(value);
    }, [value, setSearch]);

    return (
        <div
            data-slot="command-input-wrapper"
            className="flex h-10 shrink-0 items-center gap-2 border-b border-line-2 px-3"
        >
            {loading ? (
                <Spinner className="size-4 text-ink-4" label="Loading results" />
            ) : (
                <SearchIcon aria-hidden className="size-4 shrink-0 text-ink-4" strokeWidth={1.75} />
            )}
            <input
                data-slot="command-input"
                type="text"
                role="combobox"
                aria-expanded
                aria-autocomplete="list"
                aria-controls={ctx.listId}
                aria-activedescendant={ctx.activeId ?? undefined}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={value ?? ctx.search}
                onChange={(event) => {
                    ctx.setSearch(event.target.value);
                    onValueChange?.(event.target.value);
                }}
                className={cn(
                    'h-full w-full min-w-0 bg-transparent text-body text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed disabled:opacity-50',
                    className,
                )}
                {...props}
            />
        </div>
    );
}

/** The scrolling listbox that holds groups and items. */
function CommandList({ className, ...props }: React.ComponentProps<'div'>) {
    const ctx = useCommand('CommandList');
    return (
        <div
            data-slot="command-list"
            id={ctx.listId}
            role="listbox"
            className={cn('max-h-80 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-1', className)}
            {...props}
        />
    );
}

/** Shown when no item matches the query. One short line. */
function CommandEmpty({ className, ...props }: React.ComponentProps<'div'>) {
    const ctx = useCommand('CommandEmpty');
    if (ctx.visibleCount > 0) return null;
    return (
        <div
            data-slot="command-empty"
            role="presentation"
            className={cn('px-3 py-6 text-center text-description text-ink-3', className)}
            {...props}
        />
    );
}

/** A loading row, for results that arrive after the query. */
function CommandLoading({ className, children, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="command-loading"
            role="status"
            className={cn('flex items-center justify-center gap-2 px-3 py-6 text-description text-ink-3', className)}
            {...props}
        >
            <Spinner className="size-3.5" label="" aria-hidden />
            {children ?? 'Loading…'}
        </div>
    );
}

type CommandGroupProps = Omit<React.ComponentProps<'div'>, 'heading'> & {
    /** A small heading above the group's items. */
    heading?: React.ReactNode;
    /** Keep the group visible even when none of its items match. */
    forceMount?: boolean;
};

/** A titled set of items. It hides itself when none of its items match the query. */
function CommandGroup({ className, heading, forceMount = false, children, ...props }: CommandGroupProps) {
    const ctx = useCommand('CommandGroup');
    const id = React.useId();
    const headingId = `${id}-heading`;
    const hidden = !forceMount && !ctx.isGroupVisible(id);

    return (
        <GroupContext.Provider value={id}>
            <div
                data-slot="command-group"
                role="group"
                aria-labelledby={heading ? headingId : undefined}
                hidden={hidden}
                className={cn('overflow-hidden not-first:pt-1', className)}
                {...props}
            >
                {heading ? (
                    <div
                        id={headingId}
                        data-slot="command-group-heading"
                        aria-hidden
                        className="px-2 pt-1.5 pb-1 text-meta font-medium text-ink-3"
                    >
                        {heading}
                    </div>
                ) : null}
                {children}
            </div>
        </GroupContext.Provider>
    );
}

/** A hairline between groups. Hidden while a query is typed. */
function CommandSeparator({ className, ...props }: React.ComponentProps<'div'>) {
    const ctx = useCommand('CommandSeparator');
    if (ctx.search.trim()) return null;
    return (
        <div
            data-slot="command-separator"
            role="separator"
            className={cn('-mx-1 my-1 h-px bg-line-2', className)}
            {...props}
        />
    );
}

type CommandItemProps = Omit<React.ComponentProps<'div'>, 'onSelect' | 'value'> & {
    /** The text matched against the query, and passed to `onSelect`. Defaults to the item's text. */
    value?: string;
    /** Extra words that should also match, e.g. aliases. */
    keywords?: Array<string>;
    /** Runs on click or Enter. */
    onSelect?: (value: string) => void;
    /** Skip in keyboard navigation and ignore clicks. */
    disabled?: boolean;
    /** Always show, whatever the query. Use for a "Create …" row. */
    forceMount?: boolean;
};

/** One action or option. It highlights on hover and arrow keys, and runs on click or Enter. */
function CommandItem({
    className,
    value,
    keywords,
    onSelect,
    disabled = false,
    forceMount = false,
    children,
    onPointerMove,
    onClick,
    ...props
}: CommandItemProps) {
    const ctx = useCommand('CommandItem');
    const { register } = ctx;
    const groupId = React.useContext(GroupContext);
    const id = React.useId();
    const ref = React.useRef<HTMLDivElement>(null);
    const onSelectRef = React.useRef(onSelect);
    onSelectRef.current = onSelect;
    const keywordKey = keywords?.join('\u0000') ?? '';
    const textValue = value ?? (typeof children === 'string' ? children : undefined);

    React.useLayoutEffect(() => {
        const resolved = (textValue ?? ref.current?.textContent ?? '').trim();
        return register(id, {
            value: resolved,
            keywords: keywordKey ? keywordKey.split('\u0000') : [],
            groupId,
            forceMount,
            disabled,
            onSelect: (v) => onSelectRef.current?.(v),
        });
    }, [register, id, textValue, keywordKey, groupId, forceMount, disabled]);

    const visible = ctx.isVisible(id);
    const active = ctx.activeId === id;

    return (
        <div
            ref={ref}
            id={id}
            data-slot="command-item"
            role="option"
            aria-selected={active}
            aria-disabled={disabled || undefined}
            data-selected={active || undefined}
            data-disabled={disabled}
            hidden={!visible}
            onPointerMove={(event) => {
                onPointerMove?.(event);
                if (!disabled && !active) ctx.setActiveId(id);
            }}
            onClick={(event) => {
                onClick?.(event);
                if (!event.defaultPrevented) ctx.select(id);
            }}
            className={cn(
                "relative flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

/** A keyboard hint at the end of an item, e.g. "⌘K". */
function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
    return <span data-slot="command-shortcut" className={cn('ml-auto text-meta text-ink-3', className)} {...props} />;
}

type CommandDialogProps = React.ComponentProps<typeof Dialog> & {
    /** Accessible title. Visually hidden. */
    title?: string;
    /** Accessible description. Visually hidden. */
    description?: string;
    className?: string;
    /** Props for the inner {@link Command}, e.g. `shouldFilter` or `onSearchChange`. */
    commandProps?: Omit<CommandProps, 'children'>;
};

/** The command palette: a {@link Command} in a centred dialog, usually opened with ⌘K. */
function CommandDialog({
    title = 'Command palette',
    description = 'Search for a command to run.',
    className,
    commandProps,
    children,
    ...props
}: CommandDialogProps) {
    return (
        <Dialog {...props}>
            <DialogContent
                showCloseButton={false}
                className={cn(
                    'top-[15%] max-w-lg -translate-x-1/2 translate-y-0! gap-0 overflow-hidden p-0',
                    className,
                )}
            >
                <DialogTitle className="sr-only">{title}</DialogTitle>
                <DialogDescription className="sr-only">{description}</DialogDescription>
                <Command
                    {...commandProps}
                    className={cn(
                        'rounded-none bg-transparent [&_[data-slot=command-input-wrapper]]:h-12 [&_[data-slot=command-list]]:max-h-[min(24rem,60dvh)]',
                        commandProps?.className,
                    )}
                >
                    {children}
                </Command>
            </DialogContent>
        </Dialog>
    );
}

export {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandLoading,
    CommandSeparator,
    CommandShortcut,
    defaultCommandFilter,
};
export type { CommandProps, CommandInputProps, CommandItemProps, CommandGroupProps, CommandDialogProps };

export type CommandEmptyProps = React.ComponentProps<typeof CommandEmpty>;
export type CommandListProps = React.ComponentProps<typeof CommandList>;
export type CommandLoadingProps = React.ComponentProps<typeof CommandLoading>;
export type CommandSeparatorProps = React.ComponentProps<typeof CommandSeparator>;
export type CommandShortcutProps = React.ComponentProps<typeof CommandShortcut>;
