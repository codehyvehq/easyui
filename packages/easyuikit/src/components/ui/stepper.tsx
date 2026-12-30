'use client';

import * as React from 'react';
import { CheckIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Progress } from './progress.js';

type StepState = 'completed' | 'active' | 'inactive';

type StepperContextValue = {
    value: number;
    orientation: 'horizontal' | 'vertical';
    onValueChange?: (step: number) => void;
};

const StepperContext = React.createContext<StepperContextValue>({
    value: 0,
    orientation: 'horizontal',
});

type StepperItemContextValue = {
    step: number;
    state: StepState;
    disabled: boolean;
};

const StepperItemContext = React.createContext<StepperItemContextValue>({
    step: 0,
    state: 'inactive',
    disabled: false,
});

type StepperProps = Omit<React.ComponentProps<'ol'>, 'onChange'> & {
    /** Index of the current step, from 0. Earlier steps read as completed. */
    value: number;
    /** Called with a step index when a {@link StepperTrigger} is clicked. Omit for a read-only stepper. */
    onValueChange?: (step: number) => void;
    /** Lay steps out in a row (default) or a column. */
    orientation?: 'horizontal' | 'vertical';
};

/** Progress through a fixed sequence of steps, e.g. onboarding or a multi-step form. */
function Stepper({
    className,
    value,
    onValueChange,
    orientation = 'horizontal',
    'aria-label': label = 'Progress',
    ...props
}: StepperProps) {
    const context = React.useMemo(() => ({ value, orientation, onValueChange }), [value, orientation, onValueChange]);
    return (
        <StepperContext.Provider value={context}>
            <ol
                data-slot="stepper"
                data-orientation={orientation}
                aria-label={label}
                className={cn(
                    'group/stepper flex',
                    orientation === 'horizontal' ? 'w-full items-center gap-3' : 'flex-col',
                    className,
                )}
                {...props}
            />
        </StepperContext.Provider>
    );
}

type StepperItemProps = React.ComponentProps<'li'> & {
    /** This item's index, from 0. */
    step: number;
    /** Force the completed state, e.g. for a step finished out of order. */
    completed?: boolean;
    /** The step cannot be jumped to. */
    disabled?: boolean;
};

/** One step. Its state comes from its `step` index against the stepper's `value`. */
function StepperItem({ className, step, completed, disabled = false, ...props }: StepperItemProps) {
    const { value, orientation } = React.useContext(StepperContext);
    const state: StepState = step === value ? 'active' : completed || step < value ? 'completed' : 'inactive';
    const context = React.useMemo(() => ({ step, state, disabled }), [step, state, disabled]);
    return (
        <StepperItemContext.Provider value={context}>
            <li
                data-slot="stepper-item"
                data-state={state}
                data-disabled={disabled || undefined}
                aria-current={state === 'active' ? 'step' : undefined}
                className={cn(
                    'group/step',
                    orientation === 'horizontal'
                        ? 'flex min-w-0 flex-1 items-center gap-3 last:flex-initial'
                        : 'relative flex flex-col pb-6 last:pb-0',
                    className,
                )}
                {...props}
            />
        </StepperItemContext.Provider>
    );
}

/**
 * Wraps the indicator and labels. A button when the stepper has `onValueChange`,
 * otherwise plain content.
 */
function StepperTrigger({ className, onClick, ...props }: React.ComponentProps<'button'>) {
    const { onValueChange } = React.useContext(StepperContext);
    const { step, disabled } = React.useContext(StepperItemContext);
    const classes = cn(
        'flex min-w-0 items-center gap-2.5 rounded-control text-left outline-none',
        onValueChange && 'cursor-pointer focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50',
        className,
    );
    if (!onValueChange) {
        return (
            <div data-slot="stepper-trigger" className={classes}>
                {props.children}
            </div>
        );
    }
    return (
        <button
            type="button"
            data-slot="stepper-trigger"
            disabled={disabled}
            onClick={(event) => {
                onClick?.(event);
                if (!event.defaultPrevented) onValueChange(step);
            }}
            className={classes}
            {...props}
        />
    );
}

/** The numbered dot. Shows a check once the step is completed. */
function StepperIndicator({ className, children, ...props }: React.ComponentProps<'span'>) {
    const { step, state } = React.useContext(StepperItemContext);
    return (
        <span
            data-slot="stepper-indicator"
            data-state={state}
            className={cn(
                'relative z-(--z-raised) flex size-6 shrink-0 items-center justify-center rounded-full text-meta font-medium tabular-nums transition-colors duration-base ease-standard',
                'data-[state=active]:bg-primary data-[state=active]:text-primary-foreground',
                'data-[state=completed]:bg-brand data-[state=completed]:text-brand-foreground',
                'data-[state=inactive]:bg-surface data-[state=inactive]:text-ink-3 data-[state=inactive]:inset-shadow-field',
                className,
            )}
            {...props}
        >
            {children ??
                (state === 'completed' ? <CheckIcon className="size-3.5" strokeWidth={2.25} aria-hidden /> : step + 1)}
        </span>
    );
}

/** The step's name. */
function StepperTitle({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="stepper-title"
            className={cn(
                'block truncate text-body font-medium text-ink-2 group-data-[state=active]/step:text-ink',
                className,
            )}
            {...props}
        />
    );
}

/** A short line under the title. */
function StepperDescription({ className, ...props }: React.ComponentProps<'span'>) {
    return <span data-slot="stepper-description" className={cn('block text-meta text-ink-3', className)} {...props} />;
}

/** The line to the next step. Fills with the brand colour once this step is completed. */
function StepperSeparator({ className, ...props }: React.ComponentProps<'span'>) {
    const { orientation } = React.useContext(StepperContext);
    return (
        <span
            data-slot="stepper-separator"
            aria-hidden
            className={cn(
                'bg-line transition-colors duration-base ease-standard group-last/step:hidden group-data-[state=completed]/step:bg-brand',
                orientation === 'horizontal'
                    ? 'h-px min-w-3 flex-1'
                    : 'absolute top-7 bottom-1 left-3 w-px -translate-x-1/2',
                className,
            )}
            {...props}
        />
    );
}

type StepperProgressProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** Index of the current step, from 0. */
    value: number;
    /** One short name per step ("Workspace details", "Choose a plan"). Sets how many steps there are. */
    steps: ReadonlyArray<string>;
};

/**
 * The quiet form of a stepper: "Step 2 of 3", the current step's name and how far along that is
 * ("67%") on one line, over a thin {@link Progress} bar filled to the same point. For a short wizard whose steps need no
 * overview; use {@link Stepper} when people should see or jump between every step.
 */
function StepperProgress({
    value,
    steps,
    className,
    'aria-label': label = 'Progress',
    ...props
}: StepperProgressProps) {
    const current = Math.min(Math.max(value, 0), steps.length - 1);
    const summary = `Step ${current + 1} of ${steps.length}`;
    const percent = Math.round(((current + 1) / steps.length) * 100);

    return (
        <div data-slot="stepper-progress" className={cn('flex w-full flex-col gap-2', className)} {...props}>
            <div className="flex items-baseline justify-between gap-4">
                <span className="flex min-w-0 items-baseline gap-2">
                    <span className="shrink-0 text-meta text-ink-3 tabular-nums">{summary}</span>
                    <span className="truncate text-description font-medium text-ink">{steps[current]}</span>
                </span>
                <span className="shrink-0 text-meta font-medium text-ink-2 tabular-nums">{percent}%</span>
            </div>
            <Progress
                value={current + 1}
                max={steps.length}
                size="sm"
                aria-label={label}
                aria-valuetext={`${summary}: ${steps[current]} (${percent}%)`}
                className="bg-line"
            />
        </div>
    );
}

type StepperPillsStep = {
    /** The step's name. */
    title: string;
    /** One short line under the title. */
    description?: string;
};

type StepperPillsProps = Omit<React.ComponentProps<'ol'>, 'children'> & {
    /** Index of the current step, from 0. Earlier steps read as done. */
    value: number;
    /** The steps, in order; one pill each. */
    steps: ReadonlyArray<StepperPillsStep>;
};

/**
 * Steps as tiles side by side, with the controls' 6px corner: a circled number, the title and a
 * subtitle. The current tile is raised with a filled number; a finished tile takes a brand
 * outline and a check on its right; upcoming tiles stay quiet. For a wizard of two or three steps.
 */
function StepperPills({ value, steps, className, 'aria-label': label = 'Progress', ...props }: StepperPillsProps) {
    return (
        <ol
            data-slot="stepper-pills"
            aria-label={label}
            className={cn('grid w-full auto-cols-fr grid-flow-col gap-2', className)}
            {...props}
        >
            {steps.map((item, step) => {
                const state: StepState = step < value ? 'completed' : step === value ? 'active' : 'inactive';
                return (
                    <li
                        key={item.title}
                        data-slot="stepper-pill"
                        data-state={state}
                        aria-current={state === 'active' ? 'step' : undefined}
                        className={cn(
                            'group/pill flex min-h-9 min-w-0 items-center gap-2 rounded-control border py-1.5 pr-2 pl-1.5 transition-[background-color,border-color,box-shadow] duration-base ease-standard',
                            'data-[state=active]:border-line-strong data-[state=active]:bg-surface data-[state=active]:shadow-xs',
                            'data-[state=completed]:border-brand data-[state=completed]:bg-surface',
                            'data-[state=inactive]:border-line data-[state=inactive]:bg-surface/60',
                        )}
                    >
                        <span
                            aria-hidden
                            className={cn(
                                'flex size-6 shrink-0 items-center justify-center rounded-full text-meta font-medium tabular-nums transition-colors duration-base ease-standard',
                                'group-data-[state=active]/pill:bg-primary group-data-[state=active]/pill:text-primary-foreground',
                                'group-data-[state=completed]/pill:bg-brand group-data-[state=completed]/pill:text-brand-foreground',
                                'group-data-[state=inactive]/pill:text-ink-3 group-data-[state=inactive]/pill:ring-1 group-data-[state=inactive]/pill:ring-line group-data-[state=inactive]/pill:ring-inset',
                            )}
                        >
                            {step + 1}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                            <span className="truncate text-description font-medium text-ink group-data-[state=inactive]/pill:text-ink-3">
                                {item.title}
                            </span>
                            {item.description ? (
                                <span className="truncate text-meta text-ink-3">{item.description}</span>
                            ) : null}
                        </span>
                        {state === 'completed' ? (
                            <>
                                <span
                                    aria-hidden
                                    className="flex size-4 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground"
                                >
                                    <CheckIcon className="size-2.5" strokeWidth={3} />
                                </span>
                                <span className="sr-only">(completed)</span>
                            </>
                        ) : null}
                    </li>
                );
            })}
        </ol>
    );
}

export {
    Stepper,
    StepperItem,
    StepperTrigger,
    StepperIndicator,
    StepperTitle,
    StepperDescription,
    StepperSeparator,
    StepperProgress,
    StepperPills,
};
export type { StepperProps, StepperItemProps, StepperProgressProps, StepperPillsProps, StepperPillsStep };

export type StepperTriggerProps = React.ComponentProps<typeof StepperTrigger>;
export type StepperIndicatorProps = React.ComponentProps<typeof StepperIndicator>;
export type StepperTitleProps = React.ComponentProps<typeof StepperTitle>;
export type StepperDescriptionProps = React.ComponentProps<typeof StepperDescription>;
export type StepperSeparatorProps = React.ComponentProps<typeof StepperSeparator>;
