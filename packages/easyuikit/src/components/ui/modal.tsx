'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react';
import { Dialog as DialogPrimitive } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { handleDialogAutoFocus, ignoreToasts } from '../../lib/focus.js';
import { useReturnFocus } from '../../hooks/use-return-focus.js';
import { DialogCloseButton, DialogOverlay, DialogPortal } from './dialog.js';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from './dropdown-menu.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';

/* -------------------------------------------------------------------------------------------------
 * Root, trigger, close
 * -----------------------------------------------------------------------------------------------*/

/**
 * Root of a modal: a panel with a pinned header and footer and a body that scrolls. On Radix
 * Dialog, so focus is trapped, Escape and a click on the scrim close it, and focus returns to the
 * trigger. Control it with `open` / `onOpenChange` or leave it uncontrolled.
 */
function Modal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
    return <DialogPrimitive.Root data-slot="modal" {...props} />;
}

/** The element that opens the modal. Use `asChild` with a Button. */
function ModalTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="modal-trigger" {...props} />;
}

/** Closes the modal. Use `asChild` for a Cancel button in the footer. */
function ModalClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="modal-close" {...props} />;
}

/* -------------------------------------------------------------------------------------------------
 * Content
 * -----------------------------------------------------------------------------------------------*/

/**
 * Class variants for {@link ModalContent}: the panel's max width (`size`) and, optionally, a fixed
 * height (`height`) so the body scrolls inside a panel that never grows or shrinks.
 */
const modalContentVariants = cva(
    'fixed top-1/2 left-1/2 z-(--z-modal) flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-1/2 flex-col overflow-hidden rounded-card bg-surface text-body text-ink shadow-overlay outline-none data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in',
    {
        variants: {
            size: {
                xs: 'max-w-[360px]',
                sm: 'max-w-[440px]',
                md: 'max-w-[600px]',
                lg: 'max-w-[760px]',
                xl: 'max-w-[960px]',
                full: 'inset-0 h-dvh max-h-none w-full max-w-none translate-none rounded-none',
            },
            height: {
                auto: '',
                sm: 'h-[min(400px,calc(100dvh-2rem))]',
                md: 'h-[min(560px,calc(100dvh-2rem))]',
                lg: 'h-[min(720px,calc(100dvh-2rem))]',
            },
        },
        compoundVariants: [{ size: 'full', className: 'h-dvh' }],
        defaultVariants: { size: 'md', height: 'auto' },
    },
);

/** Lets a {@link ModalDescription} tell the panel it exists, so `aria-describedby` is only set then. */
const ModalDescriptionContext = React.createContext<((present: boolean) => void) | null>(null);

type ModalContentProps = React.ComponentProps<typeof DialogPrimitive.Content> &
    VariantProps<typeof modalContentVariants>;

/**
 * The panel, centred over the scrim (`size="full"` fills the viewport). It has no padding of its own: compose {@link ModalHeader},
 * {@link ModalBody} and {@link ModalFooter}. When the body is taller than the viewport it scrolls
 * and the header and footer stay put. On open, focus goes to the first field or button in the
 * body or footer, never the header's close button.
 */
function ModalContent({
    className,
    children,
    size = 'md',
    height = 'auto',
    onOpenAutoFocus,
    onCloseAutoFocus,
    onInteractOutside,
    ...props
}: ModalContentProps) {
    const [hasDescription, setHasDescription] = React.useState(false);
    const focus = useReturnFocus({
        onOpenAutoFocus: (event) => handleDialogAutoFocus(event, onOpenAutoFocus, '[data-slot=modal-header]'),
        onCloseAutoFocus,
    });
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Content
                data-slot="modal-content"
                data-size={size}
                className={cn(modalContentVariants({ size, height }), className)}
                {...(hasDescription ? {} : { 'aria-describedby': undefined })}
                {...props}
                onInteractOutside={ignoreToasts(onInteractOutside)}
                {...focus}
            >
                <ModalDescriptionContext.Provider value={setHasDescription}>
                    {children}
                </ModalDescriptionContext.Provider>
            </DialogPrimitive.Content>
        </DialogPortal>
    );
}

/* -------------------------------------------------------------------------------------------------
 * Header, title, description
 * -----------------------------------------------------------------------------------------------*/

type ModalHeaderProps = React.ComponentProps<'div'> & {
    /** Rule under the header. Defaults to `true`. */
    bordered?: boolean;
    /** Set `false` when only an action may close it. */
    showCloseButton?: boolean;
};

/**
 * A 56px row: a title or breadcrumb on the left, the close button (tooltip "Close", `Esc`) on the
 * right.
 */
function ModalHeader({ className, children, bordered = true, showCloseButton = true, ...props }: ModalHeaderProps) {
    return (
        <div
            data-slot="modal-header"
            data-bordered={bordered || undefined}
            className={cn(
                'flex h-14 flex-none items-center gap-3 py-3 pr-3 pl-5',
                bordered && 'border-b border-line-2',
                className,
            )}
            {...props}
        >
            <div className="flex min-w-0 flex-1 items-center">{children}</div>
            {showCloseButton && <DialogCloseButton />}
        </div>
    );
}

/** The modal's accessible name, shown in the header. Use {@link ModalBreadcrumb} for a trail. */
function ModalTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
    return (
        <DialogPrimitive.Title
            data-slot="modal-title"
            className={cn('truncate text-body font-medium text-ink', className)}
            {...props}
        />
    );
}

/** One or two lines of supporting copy, usually first in the body. Linked via `aria-describedby`. */
function ModalDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
    const register = React.useContext(ModalDescriptionContext);
    React.useLayoutEffect(() => {
        register?.(true);
        return () => register?.(false);
    }, [register]);
    return (
        <DialogPrimitive.Description
            data-slot="modal-description"
            className={cn('wrap-anywhere text-description text-ink-2', className)}
            {...props}
        />
    );
}

/* -------------------------------------------------------------------------------------------------
 * Body, footer
 * -----------------------------------------------------------------------------------------------*/

/** The content area. It scrolls when the panel reaches the viewport's height. */
function ModalBody({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="modal-body"
            className={cn(
                'flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-5 pt-4 pb-6',
                className,
            )}
            {...props}
        />
    );
}

type ModalFooterProps = React.ComponentProps<'div'> & {
    /** Rule above the footer. Defaults to `true`. */
    bordered?: boolean;
    /** A note or secondary action on the left, e.g. "Invites expire after 7 days". */
    start?: React.ReactNode;
};

/** The action row on a tinted strip. Actions sit right-aligned; `start` sits on the left. */
function ModalFooter({ className, children, bordered = true, start, ...props }: ModalFooterProps) {
    return (
        <div
            data-slot="modal-footer"
            data-bordered={bordered || undefined}
            className={cn(
                'flex flex-none flex-wrap items-center gap-2 bg-surface-sunken p-3',
                bordered && 'border-t border-line-2',
                className,
            )}
            {...props}
        >
            {start ? (
                <div data-slot="modal-footer-start" className="min-w-0 pl-2 text-description text-ink-3">
                    {start}
                </div>
            ) : null}
            <div className="ml-auto flex items-center gap-2">{children}</div>
        </div>
    );
}

/* -------------------------------------------------------------------------------------------------
 * Breadcrumb
 * -----------------------------------------------------------------------------------------------*/

/** Default max width of a crumb's text, in px. The current (last) crumb gets twice as much. */
const CRUMB_MAX_WIDTH = 120;

/** One choice in a crumb's switcher dropdown. */
type ModalBreadcrumbOption = {
    value: string;
    label: string;
    icon?: React.ReactNode;
};

/** One crumb for {@link ModalBreadcrumb}'s `items`. */
type ModalBreadcrumbEntry = {
    label: string;
    /** A leading glyph, avatar or favicon. */
    icon?: React.ReactNode;
    /** Makes the crumb a link. */
    href?: string;
    /** Makes the crumb a button, e.g. to step back to an earlier screen. */
    onSelect?: () => void;
    /** Makes the crumb a switcher: a dropdown to pick another record. */
    options?: ReadonlyArray<ModalBreadcrumbOption>;
    /** The selected option. */
    value?: string;
    onValueChange?: (value: string) => void;
    /** Max width of the text in px. Defaults to 120 (240 for the last crumb). */
    maxWidth?: number;
};

type CrumbContextValue = { current: boolean; measuring: boolean };
const CrumbContext = React.createContext<CrumbContextValue>({
    current: false,
    measuring: false,
});

/** True while the element's text is clipped by its max width. */
function useIsTruncated(ref: React.RefObject<HTMLElement | null>, enabled: boolean) {
    const [truncated, setTruncated] = React.useState(false);
    React.useLayoutEffect(() => {
        const element = ref.current;
        if (!enabled || !element) return;
        const check = () => setTruncated(element.scrollWidth > element.clientWidth + 0.5);
        check();
        const observer = new ResizeObserver(check);
        observer.observe(element);
        return () => observer.disconnect();
    });
    return truncated;
}

type ModalBreadcrumbItemProps = Omit<React.ComponentProps<'li'>, 'onSelect'> &
    Omit<ModalBreadcrumbEntry, 'label'> & {
        /** The crumb's text. */
        children: React.ReactNode;
        /**
         * The crumb is the current screen, and its text is the modal's title. Defaults to the last
         * crumb inside {@link ModalBreadcrumb}.
         */
        current?: boolean;
    };

const crumbClass =
    'inline-flex max-w-full min-w-0 items-center gap-2 rounded-sm text-body outline-none transition-colors duration-fast ease-standard focus-visible:shadow-focus';

/**
 * One crumb: optional icon, one line of text clamped to `maxWidth` (a tooltip shows the rest only
 * when it is clipped), and optionally a link, a button or a switcher dropdown. The current crumb
 * renders the modal's title.
 */
function ModalBreadcrumbItem({
    children,
    icon,
    href,
    onSelect,
    options,
    value,
    onValueChange,
    maxWidth,
    current: currentProp,
    className,
    ...props
}: ModalBreadcrumbItemProps) {
    const context = React.useContext(CrumbContext);
    const current = currentProp ?? context.current;
    const { measuring } = context;
    const labelRef = React.useRef<HTMLSpanElement>(null);
    const truncated = useIsTruncated(labelRef, !measuring);
    const interactive = !measuring && (options !== undefined || href !== undefined || !!onSelect);

    let label: React.ReactElement = (
        <span
            ref={labelRef}
            data-slot="modal-breadcrumb-label"
            className="block min-w-0 truncate"
            style={{
                maxWidth: maxWidth ?? (current ? CRUMB_MAX_WIDTH * 2 : CRUMB_MAX_WIDTH),
            }}
        >
            {children}
        </span>
    );
    if (current && !measuring) label = <DialogPrimitive.Title asChild>{label}</DialogPrimitive.Title>;

    const inner = (
        <>
            {icon ? (
                <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center text-ink-3 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                >
                    {icon}
                </span>
            ) : null}
            {label}
            {options ? <ChevronDownIcon aria-hidden="true" className="size-3.5 shrink-0 text-ink-4" /> : null}
        </>
    );

    const tone = cn(
        crumbClass,
        current ? 'font-medium text-ink' : 'text-ink-3',
        interactive && 'cursor-pointer hover:text-ink',
    );

    let trigger: React.ReactElement;
    if (!interactive) {
        trigger = (
            <span className={tone} aria-current={current && !measuring ? 'page' : undefined}>
                {inner}
            </span>
        );
    } else if (options) {
        trigger = (
            <button type="button" className={tone} aria-current={current ? 'page' : undefined}>
                {inner}
            </button>
        );
    } else if (href !== undefined) {
        trigger = (
            <AppLink href={href} className={tone} aria-current={current ? 'page' : undefined} onClick={onSelect}>
                {inner}
            </AppLink>
        );
    } else {
        trigger = (
            <button type="button" className={tone} onClick={onSelect}>
                {inner}
            </button>
        );
    }

    let node: React.ReactNode = trigger;
    if (!measuring) {
        const withTooltip = (child: React.ReactElement) => (
            <Tooltip open={truncated ? undefined : false}>
                <TooltipTrigger asChild>{child}</TooltipTrigger>
                <TooltipContent side="bottom">{children}</TooltipContent>
            </Tooltip>
        );
        node = options ? (
            <DropdownMenu>
                {withTooltip(<DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>)}
                <DropdownMenuContent align="start" className="max-w-72">
                    <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
                        {options.map((option) => (
                            <DropdownMenuRadioItem key={option.value} value={option.value}>
                                {option.icon}
                                <span className="truncate">{option.label}</span>
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        ) : (
            withTooltip(trigger)
        );
    }

    return (
        <li
            data-slot="modal-breadcrumb-item"
            data-current={current || undefined}
            className={cn('flex items-center', current && !measuring ? 'min-w-0' : 'shrink-0', className)}
            {...props}
        >
            {node}
        </li>
    );
}

/** The glyph between crumbs: a chevron by default. Pass children for another mark. */
function ModalBreadcrumbSeparator({ className, children, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            role="presentation"
            aria-hidden="true"
            data-slot="modal-breadcrumb-separator"
            className={cn('flex shrink-0 items-center px-1.5 text-ink-4', className)}
            {...props}
        >
            {children ?? <ChevronRightIcon className="size-3.5" strokeWidth={1.75} />}
        </li>
    );
}

/** The `…` crumb that stands in for collapsed crumbs and lists them in a menu. */
function ModalBreadcrumbEllipsis({
    hidden,
    measuring = false,
}: {
    hidden: ReadonlyArray<React.ReactElement<ModalBreadcrumbItemProps>>;
    measuring?: boolean;
}) {
    const glyph = (
        <span aria-hidden="true" className="px-1 text-body">
            …
        </span>
    );
    if (measuring) {
        return (
            <li data-slot="modal-breadcrumb-ellipsis" className="flex shrink-0 items-center">
                {glyph}
            </li>
        );
    }
    return (
        <li data-slot="modal-breadcrumb-ellipsis" className="flex shrink-0 items-center">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button
                        type="button"
                        aria-label={`Show ${hidden.length} more`}
                        className={cn(crumbClass, 'cursor-pointer text-ink-3 hover:text-ink')}
                    >
                        {glyph}
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="max-w-72">
                    {hidden.map((element, index) => {
                        const { children, href, onSelect, icon } = element.props;
                        const body = (
                            <>
                                {icon}
                                <span className="truncate">{children}</span>
                            </>
                        );
                        return href !== undefined ? (
                            <DropdownMenuItem key={index} asChild className="cursor-pointer">
                                <AppLink href={href} onClick={onSelect}>
                                    {body}
                                </AppLink>
                            </DropdownMenuItem>
                        ) : (
                            <DropdownMenuItem
                                key={index}
                                disabled={!onSelect}
                                onSelect={onSelect}
                                className="cursor-pointer"
                            >
                                {body}
                            </DropdownMenuItem>
                        );
                    })}
                </DropdownMenuContent>
            </DropdownMenu>
        </li>
    );
}

type ModalBreadcrumbProps = Omit<React.ComponentProps<'nav'>, 'children'> & {
    /** The trail, first to current. The last entry is the modal's title. */
    items?: ReadonlyArray<ModalBreadcrumbEntry>;
    /**
     * Max width of the whole trail in px. When the crumbs need more (or more than the header has),
     * the middle collapses into `…`: first › … › as many trailing crumbs as fit.
     */
    maxWidth?: number;
    /** Instead of `items`: {@link ModalBreadcrumbItem}s, plus one {@link ModalBreadcrumbSeparator} to replace the chevron. */
    children?: React.ReactNode;
};

/**
 * A breadcrumb for the modal header, in place of a title: `Settings › Members › Invite`. Pass
 * `items`, or compose {@link ModalBreadcrumbItem}s. The last crumb is the current screen and
 * names the dialog for assistive tech; earlier crumbs can step back (`onSelect`), link (`href`)
 * or switch records (`options`).
 */
function ModalBreadcrumb({ items, maxWidth, children, className, style, ...props }: ModalBreadcrumbProps) {
    const navRef = React.useRef<HTMLElement>(null);
    const measureRef = React.useRef<HTMLOListElement>(null);
    /** Index of the first crumb shown after `…`, or `null` when the full trail fits. */
    const [tail, setTail] = React.useState<number | null>(null);

    let separator: React.ReactElement = <ModalBreadcrumbSeparator />;
    let crumbs: Array<React.ReactElement<ModalBreadcrumbItemProps>>;
    if (items) {
        crumbs = items.map(({ label, ...item }, index) => (
            <ModalBreadcrumbItem key={index} {...item}>
                {label}
            </ModalBreadcrumbItem>
        ));
    } else {
        crumbs = [];
        React.Children.forEach(children, (child) => {
            if (!React.isValidElement(child)) return;
            if (child.type === ModalBreadcrumbSeparator) separator = child;
            else crumbs.push(child as React.ReactElement<ModalBreadcrumbItemProps>);
        });
    }
    const count = crumbs.length;

    const measure = React.useCallback(() => {
        const nav = navRef.current;
        const row = measureRef.current;
        if (!nav || !row) return;
        const width = (selector: string) =>
            Array.from(
                row.querySelectorAll<HTMLElement>(`:scope > ${selector}`),
                (element) => element.getBoundingClientRect().width,
            );
        const widths = width('[data-slot=modal-breadcrumb-item]');
        const gap = width('[data-slot=modal-breadcrumb-separator]')[0] ?? 0;
        const ellipsis = width('[data-slot=modal-breadcrumb-ellipsis]')[0] ?? 0;
        const available = nav.clientWidth;
        const n = widths.length;
        const total = widths.reduce((sum, w) => sum + w, 0) + gap * Math.max(0, n - 1);

        let next: number | null = null;
        if (n > 2 && total > available + 0.5) {
            let used = widths[0]! + gap + ellipsis + gap + widths[n - 1]!;
            next = n - 1;
            while (next - 1 >= 2 && used + widths[next - 1]! + gap <= available) {
                used += widths[next - 1]! + gap;
                next -= 1;
            }
        }
        setTail((previous) => (previous === next ? previous : next));
    }, []);

    React.useLayoutEffect(measure);

    React.useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;
        const observer = new ResizeObserver(measure);
        observer.observe(nav);
        return () => observer.disconnect();
    }, [measure]);

    const withContext = (element: React.ReactElement, index: number, measuring: boolean) => (
        <CrumbContext.Provider
            key={`${measuring ? 'm' : 'c'}${index}`}
            value={{ current: index === count - 1, measuring }}
        >
            {element}
        </CrumbContext.Provider>
    );

    const visible: Array<React.ReactNode> = [];
    const shown =
        tail === null || tail >= count
            ? crumbs.map((_, index) => index)
            : [0, -1, ...crumbs.map((_, index) => index).slice(tail)];
    shown.forEach((index, position) => {
        if (position > 0) visible.push(React.cloneElement(separator, { key: `s${position}` }));
        visible.push(
            index === -1 ? (
                <ModalBreadcrumbEllipsis key="ellipsis" hidden={crumbs.slice(1, tail ?? 1)} />
            ) : (
                withContext(crumbs[index]!, index, false)
            ),
        );
    });

    return (
        <nav
            ref={navRef}
            aria-label="Breadcrumb"
            data-slot="modal-breadcrumb"
            className={cn('relative flex w-full min-w-0', className)}
            style={{ maxWidth, ...style }}
            {...props}
        >
            <ol className="flex min-w-0 items-center">{visible}</ol>
            <ol
                ref={measureRef}
                aria-hidden="true"
                className="pointer-events-none invisible absolute top-0 left-0 flex w-max items-center"
            >
                {crumbs.map((element, index) => withContext(element, index, true))}
                {React.cloneElement(separator, { key: 'measure-separator' })}
                <ModalBreadcrumbEllipsis hidden={[]} measuring />
            </ol>
        </nav>
    );
}

export {
    Modal,
    ModalTrigger,
    ModalClose,
    ModalContent,
    ModalHeader,
    ModalTitle,
    ModalDescription,
    ModalBody,
    ModalFooter,
    ModalBreadcrumb,
    ModalBreadcrumbItem,
    ModalBreadcrumbSeparator,
    modalContentVariants,
};
export type {
    ModalContentProps,
    ModalHeaderProps,
    ModalFooterProps,
    ModalBreadcrumbProps,
    ModalBreadcrumbItemProps,
    ModalBreadcrumbEntry,
    ModalBreadcrumbOption,
};

export type ModalProps = React.ComponentProps<typeof Modal>;
export type ModalTriggerProps = React.ComponentProps<typeof ModalTrigger>;
export type ModalCloseProps = React.ComponentProps<typeof ModalClose>;
export type ModalTitleProps = React.ComponentProps<typeof ModalTitle>;
export type ModalDescriptionProps = React.ComponentProps<typeof ModalDescription>;
export type ModalBodyProps = React.ComponentProps<typeof ModalBody>;
export type ModalBreadcrumbSeparatorProps = React.ComponentProps<typeof ModalBreadcrumbSeparator>;
