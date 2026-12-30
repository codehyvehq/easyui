'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { Label } from '../ui/label.js';
import { Switch } from '../ui/switch.js';

type ToggleRowProps = Omit<React.ComponentProps<'div'>, 'onChange'> & {
    /** The setting's name. */
    label: React.ReactNode;
    /** What turning it on does, in one line. */
    description?: React.ReactNode;
    /** Whether it is on, when controlled. */
    checked?: boolean;
    /** Whether it starts on, when uncontrolled. */
    defaultChecked?: boolean;
    /** Called with the new state when it is switched. */
    onCheckedChange?: (checked: boolean) => void;
    /** Locks the switch, e.g. until a provider is set up. */
    disabled?: boolean;
    /** Content between the copy and the switch, such as a plan badge. */
    aside?: React.ReactNode;
    /** Id for the switch. Generated when left out. */
    switchId?: string;
};

/**
 * An on/off setting: its label and one line on what it does, with a switch at the end. The
 * switch applies at once; put rows that save together in a {@link SettingsCard} instead.
 */
function ToggleRow({
    className,
    label,
    description,
    checked,
    defaultChecked,
    onCheckedChange,
    disabled = false,
    aside,
    switchId,
    ...props
}: ToggleRowProps) {
    const autoId = React.useId();
    const id = switchId ?? `toggle-${autoId}`;
    const descriptionId = description ? `${id}-description` : undefined;

    return (
        <div
            data-slot="toggle-row"
            data-disabled={disabled || undefined}
            className={cn('flex items-start justify-between gap-4', className)}
            {...props}
        >
            <div className="flex min-w-0 flex-col gap-0.5">
                <Label htmlFor={id} className={cn(disabled && 'opacity-50')}>
                    {label}
                </Label>
                {description ? (
                    <p id={descriptionId} className="text-description text-ink-3">
                        {description}
                    </p>
                ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-3">
                {aside}
                <Switch
                    id={id}
                    checked={checked}
                    defaultChecked={defaultChecked}
                    onCheckedChange={onCheckedChange}
                    disabled={disabled}
                    aria-describedby={descriptionId}
                    className="mt-0.5"
                />
            </div>
        </div>
    );
}

export { ToggleRow };
export type { ToggleRowProps };
