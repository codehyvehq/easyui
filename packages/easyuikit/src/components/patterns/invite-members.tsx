'use client';

import * as React from 'react';
import { SendIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import { Field, FieldControl, FieldDescription, FieldLabel } from '../ui/field.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select.js';
import { TagInput } from '../ui/tag-input.js';

type InviteMembersProps = Omit<React.ComponentProps<'form'>, 'onSubmit'> & {
    /** What someone can be, with one line on what it allows. */
    roles: ReadonlyArray<{ value: string; label: string; description?: string }>;
    /** The role that is chosen at first. Defaults to the first one. */
    defaultRole?: string;
    /** The addresses that are there at first. */
    defaultEmails?: Array<string>;
    /** Seats the plan still has. The button waits when more people are named. */
    seatsLeft?: number;
    /** Sends the invitations. */
    onInvite: (emails: Array<string>, role: string) => void;
    busy?: boolean;
};

/** Several people invited at once: their addresses, one role, and how many seats are left. */
function InviteMembers({
    roles,
    defaultRole = roles[0]?.value ?? '',
    defaultEmails = [],
    seatsLeft,
    onInvite,
    busy,
    className,
    ...props
}: InviteMembersProps) {
    const [emails, setEmails] = React.useState(defaultEmails);
    const [role, setRole] = React.useState(defaultRole);
    const isOver = seatsLeft !== undefined && emails.length > seatsLeft;

    return (
        <form
            data-slot="invite-members"
            onSubmit={(event) => {
                event.preventDefault();
                if (emails.length > 0 && !isOver) onInvite(emails, role);
            }}
            className={cn('flex flex-col gap-4', className)}
            {...props}
        >
            <Field invalid={isOver}>
                <FieldLabel
                    action={
                        seatsLeft === undefined ? undefined : (
                            <span className={cn(isOver && 'text-danger-ink')}>
                                {emails.length} of {seatsLeft} free seats
                            </span>
                        )
                    }
                >
                    Email addresses
                </FieldLabel>
                <FieldControl>
                    <TagInput mode="email" value={emails} onValueChange={setEmails} placeholder="name@example.com" />
                </FieldControl>
                <FieldDescription>Separate them with a comma, or paste a list.</FieldDescription>
            </Field>
            <Field>
                <FieldLabel>Role</FieldLabel>
                <Select value={role} onValueChange={setRole}>
                    <FieldControl>
                        <SelectTrigger className="w-full">
                            <SelectValue />
                        </SelectTrigger>
                    </FieldControl>
                    <SelectContent>
                        {roles.map(({ value, label }) => (
                            <SelectItem key={value} value={value}>
                                {label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FieldDescription>{roles.find(({ value }) => value === role)?.description}</FieldDescription>
            </Field>
            <div className="flex items-center justify-end">
                <Button type="submit" loading={busy} disabled={emails.length === 0 || isOver}>
                    <SendIcon aria-hidden strokeWidth={1.75} />
                    {emails.length > 1 ? `Send ${emails.length} invitations` : 'Send invitation'}
                </Button>
            </div>
        </form>
    );
}

export { InviteMembers };
export type { InviteMembersProps };
