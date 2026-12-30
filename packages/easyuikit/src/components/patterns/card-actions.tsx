'use client';

import { Check } from 'lucide-react';

import { Button } from '../ui/button.js';

type CardActionsProps = {
    /** The form has unsaved changes: shows Discard and enables Save. */
    dirty: boolean;
    /** A save is running. */
    busy: boolean;
    /** The last save succeeded: shows "Saved" until the next change. */
    saved: boolean;
    onDiscard: () => void;
    /** Defaults to "Save changes". */
    submitLabel?: string;
};

/**
 * A settings card's footer actions: a short "Saved" status after a save, Discard while there are
 * unsaved changes, and Save (a submit button). Pass it as `SettingsCard`'s `footer`, inside a
 * `<form>`.
 */
function CardActions({ dirty, busy, saved, onDiscard, submitLabel = 'Save changes' }: CardActionsProps) {
    return (
        <>
            {saved && !dirty && (
                <span role="status" className="inline-flex items-center gap-1 text-meta font-medium text-success-ink">
                    <Check aria-hidden className="size-3.5" />
                    Saved
                </span>
            )}
            {dirty && (
                <Button type="button" variant="outline" onClick={onDiscard} disabled={busy}>
                    Discard
                </Button>
            )}
            <Button type="submit" loading={busy} disabled={!dirty}>
                {submitLabel}
            </Button>
        </>
    );
}

export { CardActions };
export type { CardActionsProps };
