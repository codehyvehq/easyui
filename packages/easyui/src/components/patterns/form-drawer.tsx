'use client';

import * as React from 'react';
import { XIcon } from 'lucide-react';

import { handleDialogAutoFocus } from '../../lib/focus.js';
import { cn } from '../../lib/utils.js';
import { Avatar, AvatarFallback } from '../ui/avatar.js';
import { Button } from '../ui/button.js';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '../ui/sheet.js';

type FormDrawerProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** What the drawer does, e.g. "New role". The hero's heading. */
    title: string;
    /** One line under the title. */
    description?: React.ReactNode;
    /** The icon in the hero's tile, e.g. `<ShieldCheck />`. */
    icon?: React.ReactNode;
    /** Called on submit; the browser default is prevented. */
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    /** Names the action, e.g. "Create role". */
    submitLabel: string;
    /** The request is running: the fields lock, the action shows a spinner and the drawer stays open. */
    submitting?: boolean;
    /** Holds only the action back, e.g. while nothing has changed. */
    submitDisabled?: boolean;
    /** `danger` for an action that removes or locks something. */
    tone?: 'default' | 'danger';
    /** Width. `sm` (512px), `md` (576px, default, as a side drawer), `lg` (672px) for wide editors. */
    size?: 'sm' | 'md' | 'lg';
    /** A note at the start of the footer, e.g. "3 scopes picked." */
    footerStart?: React.ReactNode;
    className?: string;
    /** The fields. */
    children: React.ReactNode;
};

const SIZES = {
    sm: 'sm:max-w-lg',
    md: 'sm:max-w-xl',
    lg: 'sm:max-w-2xl',
} as const;

/**
 * Adds or edits a record in a panel that slides in from the right, shaped like a side drawer: a
 * toolbar with close, a hero (icon tile, title, one line), a body that scrolls on its own, and a
 * footer with a note on the left and the action on the right. Enter in a field submits.
 */
function FormDrawer({
    open,
    onOpenChange,
    title,
    description,
    icon,
    onSubmit,
    submitLabel,
    submitting = false,
    submitDisabled = false,
    tone = 'default',
    size = 'md',
    footerStart,
    className,
    children,
}: FormDrawerProps) {
    return (
        <Sheet open={open} onOpenChange={(next) => (submitting ? undefined : onOpenChange(next))}>
            <SheetContent
                data-slot="form-drawer"
                showCloseButton={false}
                // Focus the first field, not the toolbar's close button.
                onOpenAutoFocus={(event) => handleDialogAutoFocus(event, undefined, '[data-slot=form-drawer-toolbar]')}
                className={cn(
                    'inset-y-2.5 right-2.5 h-auto w-[calc(100%-1.25rem)] gap-0 overflow-hidden rounded-panel border',
                    SIZES[size],
                    className,
                )}
            >
                <form
                    noValidate
                    className="flex min-h-0 flex-1 flex-col"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (!submitting && !submitDisabled) onSubmit(event);
                    }}
                >
                    <div className="flex flex-none flex-col border-b border-line-2">
                        <div data-slot="form-drawer-toolbar" className="flex h-12 flex-none items-center pr-3 pl-3">
                            <SheetClose asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    aria-label="Close"
                                    title="Close (Esc)"
                                    disabled={submitting}
                                >
                                    <XIcon strokeWidth={1.75} />
                                </Button>
                            </SheetClose>
                        </div>

                        <div data-slot="form-drawer-hero" className="flex items-center gap-4 px-5 pt-4 pb-5">
                            {icon ? (
                                <Avatar size="xl" shape="square">
                                    <AvatarFallback className="text-ink-2 [&_svg]:size-5.5 [&_svg]:stroke-[1.75]">
                                        {icon}
                                    </AvatarFallback>
                                </Avatar>
                            ) : null}
                            <div className="flex min-w-0 flex-1 flex-col gap-1">
                                <SheetTitle asChild>
                                    <h2 className="text-section-title text-ink">{title}</h2>
                                </SheetTitle>
                                {description ? (
                                    <SheetDescription className="text-description text-ink-3">
                                        {description}
                                    </SheetDescription>
                                ) : (
                                    <SheetDescription className="sr-only">{title}</SheetDescription>
                                )}
                            </div>
                        </div>
                    </div>

                    <div data-slot="form-drawer-body" className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5">
                        <fieldset disabled={submitting} className="flex w-full min-w-0 flex-col gap-5">
                            {children}
                        </fieldset>
                    </div>

                    <div
                        data-slot="form-drawer-footer"
                        className="flex flex-none items-center justify-between gap-3 border-t border-line-2 px-5 py-3"
                    >
                        <div className="min-w-0 text-meta text-ink-3">{footerStart}</div>
                        <Button
                            type="submit"
                            variant={tone === 'danger' ? 'destructive' : 'default'}
                            loading={submitting}
                            disabled={submitDisabled}
                            className="flex-none"
                        >
                            {submitLabel}
                        </Button>
                    </div>
                </form>
            </SheetContent>
        </Sheet>
    );
}

export { FormDrawer };
export type { FormDrawerProps };
