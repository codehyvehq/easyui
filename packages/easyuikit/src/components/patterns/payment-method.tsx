import * as React from 'react';
import { CreditCardIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Badge } from '../ui/badge.js';

type PaymentMethodProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** The kind of card or account, such as "Visa". */
    brand: string;
    /** Its last four digits. Never more of the number. */
    last4: string;
    /** When it runs out, such as "08/2027". */
    expires?: string;
    /** It runs out before the next payment, or already has. */
    state?: 'ok' | 'expiring' | 'expired';
    /** The one that is charged. */
    isDefault?: boolean;
    /** The mark of the brand. A plain card without one. */
    mark?: React.ReactNode;
    /** At the end, a button or a row menu. */
    actions?: React.ReactNode;
};

/** A saved way to pay: its kind, its last digits, when it runs out and what to do about it. */
function PaymentMethod({
    brand,
    last4,
    expires,
    state = 'ok',
    isDefault,
    mark,
    actions,
    className,
    ...props
}: PaymentMethodProps) {
    return (
        <div
            data-slot="payment-method"
            data-state={state}
            className={cn('flex min-h-15 items-center gap-3 px-4 py-2.5', className)}
            {...props}
        >
            <span
                aria-hidden
                className="grid h-8 w-11 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink-2 shadow-2xs [&_svg]:size-4.5"
            >
                {mark ?? <CreditCardIcon strokeWidth={1.75} />}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-2 text-body font-medium text-ink">
                    <span className="truncate tabular-nums">
                        {brand} ending in {last4}
                    </span>
                    {isDefault ? <Badge size="sm">Default</Badge> : null}
                </span>
                {expires ? (
                    <span
                        className={cn(
                            'text-description tabular-nums',
                            state === 'expired'
                                ? 'text-danger-ink'
                                : state === 'expiring'
                                  ? 'text-warning-ink'
                                  : 'text-ink-3',
                        )}
                    >
                        {state === 'expired' ? 'Expired' : state === 'expiring' ? 'Expires soon,' : 'Expires'} {expires}
                    </span>
                ) : null}
            </div>
            {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
        </div>
    );
}

export { PaymentMethod };
export type { PaymentMethodProps };
