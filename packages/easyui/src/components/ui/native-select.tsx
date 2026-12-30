import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { selectTriggerVariants } from './select.js';

type NativeSelectProps = Omit<React.ComponentProps<'select'>, 'size'> & VariantProps<typeof selectTriggerVariants>;

/**
 * The browser's own `<select>`, styled as a field. Prefer it on phones, inside plain HTML forms,
 * and for long lists where the platform picker is easier to use.
 */
function NativeSelect({ className, size = 'md', ...props }: NativeSelectProps) {
    return (
        <div data-slot="native-select-wrapper" className={cn('group/native-select relative w-full', className)}>
            <select
                data-slot="native-select"
                data-size={size}
                className={cn(selectTriggerVariants({ size }), 'appearance-none pr-8')}
                {...props}
            />
            <ChevronDownIcon
                aria-hidden
                strokeWidth={1.75}
                className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-ink-3"
            />
        </div>
    );
}

/** One `<option>`. */
function NativeSelectOption({ ...props }: React.ComponentProps<'option'>) {
    return <option data-slot="native-select-option" {...props} />;
}

/** An `<optgroup>` with a label. */
function NativeSelectOptGroup({ ...props }: React.ComponentProps<'optgroup'>) {
    return <optgroup data-slot="native-select-optgroup" {...props} />;
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup };
export type { NativeSelectProps };

export type NativeSelectOptionProps = React.ComponentProps<typeof NativeSelectOption>;
export type NativeSelectOptGroupProps = React.ComponentProps<typeof NativeSelectOptGroup>;
