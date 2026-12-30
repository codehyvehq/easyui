'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import {
    Modal,
    ModalBody,
    ModalBreadcrumb,
    ModalClose,
    ModalContent,
    ModalDescription,
    ModalFooter,
    ModalHeader,
    ModalTitle,
} from '../ui/modal.js';
import type { ModalBreadcrumbEntry } from '../ui/modal.js';

type FormDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** What the dialog does, e.g. "New role". The header's title, or the breadcrumb's last crumb. */
    title: string;
    /** One line at the top of the body. */
    description?: React.ReactNode;
    /**
     * A breadcrumb header in place of the title, e.g. Members › Invite. Give the crumbs before the
     * title; the title is appended as the current crumb.
     */
    breadcrumb?: ReadonlyArray<ModalBreadcrumbEntry>;
    /** Shorthand for `breadcrumb` with plain text crumbs, e.g. `["Members", "Roles"]`. */
    trail?: ReadonlyArray<string>;
    /** Called on submit; the browser default is prevented. */
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    /** Names the action, e.g. "Create role". */
    submitLabel: string;
    /** The request is running: the fields lock, the action shows a spinner and the dialog stays open. */
    submitting?: boolean;
    /** A click outside does not close it, e.g. once something is typed. */
    keepOpen?: boolean;
    /** Holds only the action back, e.g. while nothing has changed. */
    submitDisabled?: boolean;
    /** `danger` for an action that removes or locks something. */
    tone?: 'default' | 'danger';
    /** Width. `sm` (440px) for a few fields, `md` (600px, default), `lg` (760px) for a two-column editor. */
    size?: 'sm' | 'md' | 'lg';
    /** A note at the start of the footer. */
    footerStart?: React.ReactNode;
    /** Defaults to "Cancel". */
    cancelLabel?: string;
    className?: string;
    /** The fields. Stack them with `FieldGroup`. */
    children: React.ReactNode;
};

/**
 * A modal that holds one form: a header (title or breadcrumb), a body that scrolls on its own,
 * and a tinted footer with Cancel and the action. Enter in a field submits.
 */
function FormDialog({
    open,
    onOpenChange,
    title,
    description,
    breadcrumb,
    trail,
    onSubmit,
    submitLabel,
    submitting = false,
    keepOpen = false,
    submitDisabled = false,
    tone = 'default',
    size = 'md',
    footerStart,
    cancelLabel = 'Cancel',
    className,
    children,
}: FormDialogProps) {
    const crumbs = breadcrumb ?? trail?.map((label) => ({ label }));
    return (
        <Modal open={open} onOpenChange={(next) => (submitting ? undefined : onOpenChange(next))}>
            <ModalContent
                data-slot="form-dialog"
                size={size}
                className={className}
                onInteractOutside={(event) => keepOpen && event.preventDefault()}
            >
                <form
                    noValidate
                    className="flex min-h-0 flex-1 flex-col"
                    onSubmit={(event) => {
                        event.preventDefault();
                        if (!submitting && !submitDisabled) onSubmit(event);
                    }}
                >
                    <ModalHeader>
                        {crumbs?.length ? (
                            <ModalBreadcrumb items={[...crumbs, { label: title }]} />
                        ) : (
                            <ModalTitle>{title}</ModalTitle>
                        )}
                    </ModalHeader>

                    <ModalBody data-slot="form-dialog-body">
                        {description ? <ModalDescription>{description}</ModalDescription> : null}
                        <fieldset
                            disabled={submitting}
                            className={cn('flex w-full min-w-0 flex-col gap-5', description && 'mt-1')}
                        >
                            {children}
                        </fieldset>
                    </ModalBody>

                    <ModalFooter data-slot="form-dialog-footer" start={footerStart}>
                        <ModalClose asChild>
                            <Button type="button" variant="outline" disabled={submitting}>
                                {cancelLabel}
                            </Button>
                        </ModalClose>
                        <Button
                            type="submit"
                            variant={tone === 'danger' ? 'destructive' : 'default'}
                            loading={submitting}
                            disabled={submitDisabled}
                        >
                            {submitLabel}
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}

export { FormDialog };
export type { FormDialogProps };
