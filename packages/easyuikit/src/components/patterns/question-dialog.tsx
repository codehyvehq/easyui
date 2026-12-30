'use client';

import * as React from 'react';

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
} from '../ui/modal.js';

type QuestionDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The crumbs of where it was asked, e.g. `["Settings", "Members"]`. */
    trail?: ReadonlyArray<string>;
    /** What it is about in a word or two, e.g. "Remove". The last crumb. */
    subject: string;
    /** The whole question, e.g. "Remove Mina?". It names the dialog. */
    question: string;
    /** What happens then, in one or two sentences. */
    description?: React.ReactNode;
    /** The harmless answer. It has the focus at first. */
    cancelLabel?: string;
    /** The answer is being carried out: the dialog stays open. */
    busy?: boolean;
    /** The other button. */
    action: React.ReactNode;
    onCloseAutoFocus?: (event: Event) => void;
    /** More under the description, such as why it was refused. */
    children?: React.ReactNode;
};

/**
 * A question before something happens, in the frame of every modal. A click outside does not answer
 * it; Escape and the close button are the harmless answer.
 */
function QuestionDialog({
    open,
    onOpenChange,
    trail = [],
    subject,
    question,
    description,
    cancelLabel = 'Cancel',
    busy = false,
    action,
    onCloseAutoFocus,
    children,
}: QuestionDialogProps) {
    const cancel = React.useRef<HTMLButtonElement>(null);
    const id = React.useId();

    return (
        <Modal open={open} onOpenChange={(next) => (busy ? undefined : onOpenChange(next))}>
            <ModalContent
                data-slot="question-dialog"
                role="alertdialog"
                aria-labelledby={id}
                size="sm"
                onInteractOutside={(event) => event.preventDefault()}
                onOpenAutoFocus={(event) => {
                    event.preventDefault();
                    cancel.current?.focus({ preventScroll: true });
                }}
                onCloseAutoFocus={onCloseAutoFocus}
            >
                <ModalHeader>
                    <ModalBreadcrumb items={[...trail, subject].map((label) => ({ label }))} />
                </ModalHeader>
                <ModalBody>
                    <div className="flex flex-col gap-1">
                        <h2 id={id} className="text-section-title wrap-anywhere text-ink">
                            {question}
                        </h2>
                        {description ? <ModalDescription>{description}</ModalDescription> : null}
                    </div>
                    {children}
                </ModalBody>
                <ModalFooter>
                    <ModalClose asChild>
                        <Button ref={cancel} type="button" variant="outline" disabled={busy}>
                            {cancelLabel}
                        </Button>
                    </ModalClose>
                    {action}
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}

export { QuestionDialog };
export type { QuestionDialogProps };
