'use client';

import * as React from 'react';

import { Button } from '../ui/button.js';
import { CopyButton } from '../ui/copy-button.js';
import { Field, FieldControl, FieldError } from '../ui/field.js';
import { Input } from '../ui/input.js';
import {
    Modal,
    ModalBody,
    ModalBreadcrumb,
    ModalContent,
    ModalDescription,
    ModalFooter,
    ModalHeader,
    ModalTitle,
} from '../ui/modal.js';
import type { ModalBreadcrumbEntry } from '../ui/modal.js';

type ConfirmDangerDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /**
     * The question, e.g. "Delete this workspace?". The header's title, or with `breadcrumb` the
     * first line of the body.
     */
    title: string;
    /** The consequence, in one or two sentences. */
    description?: React.ReactNode;
    /** A breadcrumb header, e.g. Pipelines › Sales › Delete stage. The last crumb names the dialog. */
    breadcrumb?: ReadonlyArray<ModalBreadcrumbEntry>;
    /** What is lost, in a danger callout led by "Warning:". */
    warning?: React.ReactNode;
    /** The exact text to type before the action unlocks, e.g. the workspace's name. */
    phrase?: string;
    /** Names the action, e.g. "Delete workspace". Its first word also reads "To delete, type …". */
    confirmLabel: string;
    /** Defaults to "Cancel". */
    cancelLabel?: string;
    /** The action is running: the button shows a spinner and the dialog stays open. */
    busy?: boolean;
    /**
     * Called when the action is confirmed. Return a promise to show the spinner until it settles:
     * the dialog closes when it resolves and stays open when it rejects. Otherwise close it yourself.
     */
    onConfirm: () => unknown;
    /** Holds the action back, e.g. until a reason below is filled in. */
    confirmDisabled?: boolean;
    /** More fields under the phrase, such as a reason. */
    children?: React.ReactNode;
};

/**
 * A confirmation for actions that cannot be undone: a modal with a title or breadcrumb header, an
 * optional warning callout and, with `phrase`, a type-to-confirm field with a copy chip. The
 * action unlocks once the text matches, so a stray click cannot trigger it. Enter confirms.
 * It does not close on an outside click, and resets each time it opens.
 */
function ConfirmDangerDialog({ open, onOpenChange, busy, ...props }: ConfirmDangerDialogProps) {
    const [pending, setPending] = React.useState(false);
    const loading = busy ?? pending;
    const inputRef = React.useRef<HTMLInputElement>(null);
    const confirmRef = React.useRef<HTMLButtonElement>(null);
    const cancelRef = React.useRef<HTMLButtonElement>(null);

    return (
        <Modal open={open} onOpenChange={(next) => (loading ? undefined : onOpenChange(next))}>
            <ModalContent
                data-slot="confirm-danger-dialog"
                role="alertdialog"
                onInteractOutside={(event) => event.preventDefault()}
                onOpenAutoFocus={(event) => {
                    // The phrase field, else the first extra field, else the action (or Cancel while the
                    // action is held back).
                    event.preventDefault();
                    const content = event.target as HTMLElement;
                    const field = content.querySelector<HTMLElement>(
                        '[data-slot=confirm-danger-fields] :is(input, select, textarea):not(:disabled)',
                    );
                    const confirm = confirmRef.current;
                    const target =
                        inputRef.current ?? field ?? (confirm && !confirm.disabled ? confirm : cancelRef.current);
                    target?.focus();
                }}
            >
                {/* The body unmounts on close, so the typed phrase and error reset by themselves. */}
                <ConfirmDangerBody
                    {...props}
                    loading={loading}
                    inputRef={inputRef}
                    confirmRef={confirmRef}
                    cancelRef={cancelRef}
                    onClose={() => onOpenChange(false)}
                    run={async () => {
                        const result = props.onConfirm();
                        if (!(result instanceof Promise)) return;
                        if (busy === undefined) setPending(true);
                        try {
                            await result;
                            onOpenChange(false);
                        } catch {
                            // The caller reports the failure; the dialog stays open for another try.
                        } finally {
                            if (busy === undefined) setPending(false);
                        }
                    }}
                />
            </ModalContent>
        </Modal>
    );
}

/** Owns the typed phrase and error, so they reset each time the dialog opens. */
function ConfirmDangerBody({
    title,
    description,
    breadcrumb,
    warning,
    phrase,
    confirmLabel,
    cancelLabel = 'Cancel',
    loading,
    confirmDisabled = false,
    children,
    inputRef,
    confirmRef,
    cancelRef,
    onClose,
    run,
}: Omit<ConfirmDangerDialogProps, 'open' | 'onOpenChange' | 'busy' | 'onConfirm'> & {
    loading: boolean;
    inputRef: React.RefObject<HTMLInputElement | null>;
    confirmRef: React.RefObject<HTMLButtonElement | null>;
    cancelRef: React.RefObject<HTMLButtonElement | null>;
    onClose: () => void;
    run: () => void;
}) {
    const [typed, setTyped] = React.useState('');
    const [failed, setFailed] = React.useState(false);
    const matches = phrase === undefined || typed.trim() === phrase;
    const ready = matches && !confirmDisabled;
    const verb = confirmLabel.split(' ')[0]?.toLowerCase() || 'confirm';

    // Enter confirms. A capture-phase listener runs before anything inside (a combobox, a command
    // list) can act on the key. Enter on another button or in a textarea keeps its own meaning.
    React.useEffect(() => {
        if (loading) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Enter' || event.isComposing) return;
            const target = event.target as HTMLElement | null;
            if (target?.closest('textarea, a[href], [role=menu], [role=listbox]')) return;
            if (target?.closest('button') && target.closest('button') !== confirmRef.current) return;
            event.preventDefault();
            event.stopPropagation();
            if (ready) run();
            else if (!matches) setFailed(true);
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => document.removeEventListener('keydown', onKeyDown, true);
    }, [loading, ready, matches, run, confirmRef]);

    const body = breadcrumb?.length ? <p className="text-body text-ink">{title}</p> : null;

    return (
        <>
            <ModalHeader>
                {breadcrumb?.length ? <ModalBreadcrumb items={breadcrumb} /> : <ModalTitle>{title}</ModalTitle>}
            </ModalHeader>

            <ModalBody>
                {body || description ? (
                    <div className="flex flex-col gap-1">
                        {body}
                        {description ? <ModalDescription>{description}</ModalDescription> : null}
                    </div>
                ) : null}

                {warning ? (
                    <div data-slot="confirm-danger-warning" className="rounded-lg bg-danger-bg p-3">
                        <p className="border-l-2 border-danger pl-3 text-description text-danger-ink">
                            <strong className="font-medium">Warning:</strong> {warning}
                        </p>
                    </div>
                ) : null}

                {phrase !== undefined ? (
                    <div className="flex flex-col gap-3">
                        <p className="text-description text-ink-2">
                            To {verb}, type{' '}
                            <span
                                data-slot="confirm-danger-phrase-chip"
                                className="inline-flex items-center gap-1 rounded-lg bg-muted py-0.5 pr-0.5 pl-2 align-middle"
                            >
                                <span className="font-medium break-all text-ink">{phrase}</span>
                                <CopyButton
                                    value={phrase}
                                    size="icon-xs"
                                    label={`Copy ${phrase}`}
                                    disabled={loading}
                                    onClick={() => {
                                        inputRef.current?.focus();
                                        inputRef.current?.select();
                                    }}
                                />
                            </span>{' '}
                            below
                        </p>
                        <Field invalid={failed && !matches}>
                            <FieldControl>
                                <Input
                                    ref={inputRef}
                                    value={typed}
                                    placeholder={`Enter ${phrase}`}
                                    aria-label={`Type ${phrase} to confirm`}
                                    onChange={(event) => {
                                        setTyped(event.target.value);
                                        setFailed(false);
                                    }}
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    spellCheck={false}
                                    disabled={loading}
                                    data-slot="confirm-danger-phrase"
                                />
                            </FieldControl>
                            <FieldError>{failed && !matches ? `${phrase} does not match` : null}</FieldError>
                        </Field>
                    </div>
                ) : null}

                {children ? (
                    <fieldset
                        disabled={loading}
                        data-slot="confirm-danger-fields"
                        className="flex min-w-0 flex-col gap-4"
                    >
                        {children}
                    </fieldset>
                ) : null}
            </ModalBody>

            <ModalFooter>
                <Button ref={cancelRef} type="button" variant="outline" disabled={loading} onClick={onClose}>
                    {cancelLabel}
                </Button>
                <Button
                    ref={confirmRef}
                    type="button"
                    variant="destructive"
                    loading={loading}
                    disabled={!ready}
                    onClick={run}
                >
                    {confirmLabel}
                </Button>
            </ModalFooter>
        </>
    );
}

export { ConfirmDangerDialog };
export type { ConfirmDangerDialogProps };
