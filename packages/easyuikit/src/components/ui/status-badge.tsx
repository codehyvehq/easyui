import { Badge } from './badge.js';
import type { BadgeProps } from './badge.js';

/** How one status looks as a badge: its label, tone and fill. */
type BadgeLook = {
    label: string;
    tone?: BadgeProps['tone'];
    variant?: BadgeProps['variant'];
    /** Show a leading status dot. */
    dot?: boolean;
};

type StatusBadgeProps<S extends string> = Omit<BadgeProps, 'tone' | 'variant' | 'children' | 'asChild'> & {
    status: S;
    /** Every status's look. Keep one table per kind of record, next to its type. */
    looks: Record<S, BadgeLook>;
};

/**
 * A record's status as a {@link Badge}, through a look table, so every screen shows a status
 * with the same label and tone.
 */
function StatusBadge<S extends string>({ status, looks, dot, ...props }: StatusBadgeProps<S>) {
    const look = looks[status];
    return (
        <Badge data-status={status} tone={look.tone} variant={look.variant} dot={dot ?? look.dot} {...props}>
            {look.label}
        </Badge>
    );
}

export { StatusBadge };
export type { BadgeLook, StatusBadgeProps };
