import * as React from 'react';
import { Loader2Icon } from 'lucide-react';

import { cn } from '../../lib/utils.js';

/** An indeterminate loading indicator. Pass `label` when nothing nearby says what is loading. */
function Spinner({ className, label = 'Loading', ...props }: React.ComponentProps<'svg'> & { label?: string }) {
    return (
        <Loader2Icon
            data-slot="spinner"
            role="status"
            aria-label={label}
            className={cn('size-4 animate-spin text-current motion-reduce:animate-spin-slow', className)}
            {...props}
        />
    );
}

export { Spinner };

export type SpinnerProps = React.ComponentProps<typeof Spinner>;
