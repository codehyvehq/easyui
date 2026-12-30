'use client';

import * as React from 'react';
import { ChevronDownIcon, ChevronUpIcon, XIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '../ui/sheet.js';
import {
    UnderlineTabs,
    UnderlineTabsContent,
    UnderlineTabsCount,
    UnderlineTabsList,
    UnderlineTabsTrigger,
} from '../ui/underline-tabs.js';

/** One tab along the drawer's head. */
type SideDrawerTab = { value: string; label: string; count?: number };

type SideDrawerProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Names the drawer for screen readers, e.g. the record's name. */
    title: string;
    /** Describes the drawer for screen readers. */
    description?: string;
    /** Where the record sits in the list, e.g. "2 of 7". Shows the previous/next buttons. */
    position?: string;
    /** Shows the record before. Leave out on the first record. */
    onPrevious?: () => void;
    /** Shows the record after. Leave out on the last record. */
    onNext?: () => void;
    /** What a record is called, for the previous/next labels. Defaults to "record". */
    noun?: string;
    /** Buttons at the end of the toolbar, such as Edit. */
    actions?: React.ReactNode;
    /** The record's avatar, name, status and key facts. */
    hero?: React.ReactNode;
    /** Tabs under the hero. The body is the content of the tab shown. */
    tabs?: ReadonlyArray<SideDrawerTab>;
    /** The tab shown. */
    tab?: string;
    onTabChange?: (value: string) => void;
    /** Moves the focus when it closes. Defaults to what had it before. */
    onCloseAutoFocus?: (event: Event) => void;
    className?: string;
    /** Buttons that stay at the foot, under the body, such as a decision about the record. */
    footer?: React.ReactNode;
    /** The body. It scrolls on its own. */
    children?: React.ReactNode;
};

/**
 * A record's details in a panel that slides in from the right and floats off the window's edges:
 * a toolbar (close, previous and next, the record's actions), a hero, optional tabs, and a body
 * that scrolls on its own. Arrow up / down step through records while the toolbar has focus.
 */
function SideDrawer({
    open,
    onOpenChange,
    title,
    description,
    position,
    onPrevious,
    onNext,
    noun = 'record',
    actions,
    hero,
    tabs,
    tab,
    onTabChange,
    onCloseAutoFocus,
    className,
    footer,
    children,
}: SideDrawerProps) {
    const locale = useLocale();
    const hasTabs = Boolean(tabs && tabs.length > 0);
    const current = tab ?? tabs?.[0]?.value ?? '';

    const body = (
        <div
            data-slot="side-drawer-body"
            className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-4 py-6 sm:px-6"
        >
            {children}
        </div>
    );

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                data-slot="side-drawer"
                showCloseButton={false}
                onCloseAutoFocus={onCloseAutoFocus}
                className={cn(
                    'inset-y-2.5 right-2.5 h-auto w-[calc(100%-1.25rem)] gap-0 overflow-hidden rounded-panel border sm:max-w-xl',
                    className,
                )}
            >
                <SheetTitle className="sr-only">{title}</SheetTitle>
                <SheetDescription className="sr-only">{description ?? title}</SheetDescription>

                <UnderlineTabs
                    value={current}
                    onValueChange={onTabChange}
                    className="flex min-h-0 flex-1 flex-col gap-0"
                >
                    <div className="flex flex-none flex-col border-b border-line-2">
                        <div
                            data-slot="side-drawer-toolbar"
                            className="flex h-12 flex-none items-center justify-between gap-3 px-2.5 sm:px-4.5"
                            onKeyDown={(event) => {
                                if (event.key === 'ArrowUp' && onPrevious) {
                                    event.preventDefault();
                                    onPrevious();
                                } else if (event.key === 'ArrowDown' && onNext) {
                                    event.preventDefault();
                                    onNext();
                                }
                            }}
                        >
                            <div className="flex min-w-0 items-center gap-1">
                                <SheetClose asChild>
                                    <Button variant="ghost" size="icon-sm" aria-label="Close" title="Close (Esc)">
                                        <XIcon strokeWidth={1.75} />
                                    </Button>
                                </SheetClose>
                                {position ? (
                                    <>
                                        <span aria-hidden="true" className="mx-1 h-4 w-px bg-line" />
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            onClick={onPrevious}
                                            disabled={!onPrevious}
                                            aria-label={`Previous ${noun}`}
                                            title={`Previous ${noun}`}
                                        >
                                            <ChevronUpIcon strokeWidth={1.75} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            onClick={onNext}
                                            disabled={!onNext}
                                            aria-label={`Next ${noun}`}
                                            title={`Next ${noun}`}
                                        >
                                            <ChevronDownIcon strokeWidth={1.75} />
                                        </Button>
                                        <span className="ml-1 text-meta whitespace-nowrap text-ink-3 tabular-nums">
                                            {position}
                                        </span>
                                    </>
                                ) : null}
                            </div>
                            {actions ? <div className="flex items-center gap-1.5">{actions}</div> : null}
                        </div>

                        {hero ? (
                            <div
                                data-slot="side-drawer-hero"
                                className={cn('px-4 pt-3 sm:px-6', hasTabs ? 'pb-3' : 'pb-6')}
                            >
                                {hero}
                            </div>
                        ) : null}

                        {hasTabs ? (
                            <UnderlineTabsList variant="plate" className="px-2 shadow-none sm:px-4">
                                {tabs!.map((item) => (
                                    <UnderlineTabsTrigger key={item.value} value={item.value}>
                                        {item.label}
                                        {item.count !== undefined ? (
                                            <UnderlineTabsCount>{item.count.toLocaleString(locale)}</UnderlineTabsCount>
                                        ) : null}
                                    </UnderlineTabsTrigger>
                                ))}
                            </UnderlineTabsList>
                        ) : null}
                    </div>

                    {hasTabs ? (
                        // Each tab starts at its top.
                        <UnderlineTabsContent key={current} value={current} className="flex min-h-0 flex-1 flex-col">
                            {body}
                        </UnderlineTabsContent>
                    ) : (
                        body
                    )}
                    {footer ? (
                        <div
                            data-slot="side-drawer-footer"
                            className="flex flex-none justify-end gap-2 border-t border-line-2 px-4 py-3 sm:px-6"
                        >
                            {footer}
                        </div>
                    ) : null}
                </UnderlineTabs>
            </SheetContent>
        </Sheet>
    );
}

type SideDrawerSectionProps = Omit<React.ComponentProps<'section'>, 'title'> & {
    /** The section's name, shown as a small caption. */
    title: React.ReactNode;
    /** A link or small button at the end of the caption row. */
    action?: React.ReactNode;
    /** Wrap the children in a card, for rows. */
    card?: boolean;
};

/** One block of a drawer's body under a small caption. */
function SideDrawerSection({ className, title, action, card, children, ...props }: SideDrawerSectionProps) {
    const id = React.useId();

    return (
        <section
            data-slot="side-drawer-section"
            aria-labelledby={id}
            className={cn('flex flex-col gap-3', className)}
            {...props}
        >
            <div className="flex min-h-6 items-center justify-between gap-3">
                <h3 id={id} className="text-description font-medium text-ink-2">
                    {title}
                </h3>
                {action}
            </div>
            {card ? <div className="overflow-hidden rounded-card border border-line">{children}</div> : children}
        </section>
    );
}

export { SideDrawer, SideDrawerSection };
export type { SideDrawerProps, SideDrawerTab, SideDrawerSectionProps };
