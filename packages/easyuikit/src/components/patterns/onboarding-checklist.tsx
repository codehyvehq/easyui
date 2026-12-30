'use client';

import * as React from 'react';
import { CheckIcon, ChevronDownIcon, ClockIcon, LockIcon, XIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';

/** One step of the checklist. */
type OnboardingStep = {
    id: string;
    title: string;
    /** One or two lines on what the step gives and what it takes. Shown while the step is open. */
    description?: React.ReactNode;
    done: boolean;
    /** Who did it and when, such as "Maya, 17 Mar". Stands at the end of a finished step. */
    doneNote?: string;
    /** About how many minutes it takes. */
    minutes?: number;
    /** The step's call to action, a small button. */
    action?: React.ReactNode;
    /** Beside it, a quieter way: "Skip" or "Learn more". */
    secondaryAction?: React.ReactNode;
    /** Why it cannot be done yet, such as "After you choose a plan". */
    lockedBy?: string;
};

type OnboardingChecklistProps = Omit<React.ComponentProps<'section'>, 'title'> & {
    /** Defaults to "Get started". */
    title?: React.ReactNode;
    /** One line under the title on what the steps lead to. */
    description?: React.ReactNode;
    steps: ReadonlyArray<OnboardingStep>;
    /** What stands in place of the description once every step is done. */
    doneDescription?: React.ReactNode;
    /** Shows a dismiss button. Hide the checklist for good here. */
    onDismiss?: () => void;
    /** Names the dismiss button. Defaults to "Dismiss checklist". */
    dismissLabel?: string;
};

/** How far along it is, as a ring as high as a title and its second line. */
function ProgressRing({ value, max }: { value: number; max: number }) {
    const length = 2 * Math.PI * 18;
    const isDone = value === max;
    return (
        <span
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-label="Steps done"
            className="relative grid size-11 shrink-0 place-items-center"
        >
            <svg viewBox="0 0 44 44" aria-hidden className="absolute inset-0 -rotate-90">
                <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" className="stroke-canvas-sunken" />
                {value > 0 ? (
                    <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={length}
                        strokeDashoffset={length * (1 - value / Math.max(max, 1))}
                        className={cn(
                            'transition-[stroke-dashoffset] duration-moderate ease-standard',
                            isDone ? 'stroke-success' : 'stroke-brand',
                        )}
                    />
                ) : null}
            </svg>
            {isDone ? (
                <CheckIcon aria-hidden className="size-4 text-success-ink" strokeWidth={2.25} />
            ) : (
                <span aria-hidden className="text-meta font-medium text-ink tabular-nums">
                    {value}/{max}
                </span>
            )}
        </span>
    );
}

/**
 * The first steps of a new workspace. The head says how far along it is and how long the rest
 * takes. Every step opens in place, with what it gives and its action; the next one is open at
 * first. A finished step keeps its place and says who did it, and a locked one says what it
 * waits for.
 */
function OnboardingChecklist({
    className,
    title = 'Get started',
    description,
    steps,
    doneDescription = 'Everything is set up.',
    onDismiss,
    dismissLabel = 'Dismiss checklist',
    ...props
}: OnboardingChecklistProps) {
    const id = React.useId();
    const done = steps.filter((step) => step.done).length;
    const next = steps.find((step) => !step.done && !step.lockedBy);
    const minutes = steps.reduce((sum, step) => sum + (step.done ? 0 : (step.minutes ?? 0)), 0);
    const isDone = done === steps.length;

    // Until someone picks a step, the next one is open; when it is done, the one after it opens.
    const [picked, setPicked] = React.useState<string | null | undefined>(undefined);
    const nextId = next?.id;
    React.useEffect(() => setPicked(undefined), [nextId]);
    const open = picked === undefined ? nextId : picked;

    return (
        <section
            data-slot="onboarding-checklist"
            aria-labelledby={id}
            className={cn('overflow-hidden rounded-card border border-line bg-surface shadow-2xs', className)}
            {...props}
        >
            <div className="flex items-center gap-3 p-4">
                <ProgressRing value={done} max={steps.length} />
                <div className="flex min-w-0 flex-1 flex-col">
                    <h2 id={id} className="text-section-title text-ink">
                        {title}
                    </h2>
                    {isDone || description ? (
                        <p className="text-description text-ink-3">{isDone ? doneDescription : description}</p>
                    ) : null}
                </div>
                {!isDone && minutes > 0 ? (
                    <span className="flex shrink-0 items-center gap-1.5 text-description text-ink-3 tabular-nums max-sm:hidden">
                        <ClockIcon aria-hidden className="size-3.5" strokeWidth={1.75} />
                        About {minutes} min left
                    </span>
                ) : null}
                {onDismiss ? (
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={dismissLabel}
                        title={dismissLabel}
                        onClick={onDismiss}
                        className="-mr-1.5"
                    >
                        <XIcon strokeWidth={1.75} />
                    </Button>
                ) : null}
            </div>

            <ol aria-labelledby={id} className="divide-y divide-line-2 border-t border-line-2">
                {steps.map((step, at) => {
                    const isLocked = !step.done && Boolean(step.lockedBy);
                    const canOpen = !step.done && !isLocked && Boolean(step.description || step.action);
                    const isOpen = canOpen && open === step.id;
                    const bodyId = `${id}-${step.id}`;
                    const trailing = step.done
                        ? step.doneNote
                        : isLocked
                          ? step.lockedBy
                          : step.minutes
                            ? `${step.minutes} min`
                            : null;
                    const head = (
                        <>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'grid size-6 shrink-0 place-items-center rounded-full border text-meta font-medium tabular-nums',
                                    step.done
                                        ? 'border-transparent bg-success-bg text-success-ink'
                                        : step === next
                                          ? 'border-brand text-brand-deep'
                                          : 'border-line-strong text-ink-3',
                                )}
                            >
                                {step.done ? (
                                    <CheckIcon className="size-3.5" strokeWidth={2.25} />
                                ) : isLocked ? (
                                    <LockIcon className="size-3" strokeWidth={2} />
                                ) : (
                                    at + 1
                                )}
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col text-left sm:flex-row sm:items-center sm:gap-3">
                                <span
                                    className={cn(
                                        'min-w-0 flex-1 text-body font-medium',
                                        step.done || isLocked ? 'text-ink-3' : 'text-ink',
                                    )}
                                >
                                    {step.title}
                                    {step.done ? <span className="sr-only">, done</span> : null}
                                </span>
                                {trailing ? (
                                    <span className="shrink-0 text-description text-ink-3 tabular-nums">
                                        {trailing}
                                    </span>
                                ) : null}
                            </span>
                            {canOpen ? (
                                <ChevronDownIcon
                                    aria-hidden
                                    strokeWidth={1.75}
                                    className={cn(
                                        'size-4 shrink-0 text-ink-3 transition-transform duration-fast ease-standard',
                                        isOpen && 'rotate-180',
                                    )}
                                />
                            ) : null}
                        </>
                    );
                    return (
                        <li
                            key={step.id}
                            data-slot="onboarding-step"
                            data-state={step.done ? 'done' : isLocked ? 'locked' : step === next ? 'next' : 'todo'}
                        >
                            <h3>
                                {canOpen ? (
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={bodyId}
                                        onClick={() => setPicked(isOpen ? null : step.id)}
                                        className="flex min-h-12 w-full items-center gap-3 px-4 py-2 outline-none hover:bg-hover focus-visible:shadow-focus-inset"
                                    >
                                        {head}
                                    </button>
                                ) : (
                                    <span className="flex min-h-12 w-full items-center gap-3 px-4 py-2">{head}</span>
                                )}
                            </h3>
                            {isOpen ? (
                                <div id={bodyId} className="flex flex-col gap-3 pr-4 pb-4 pl-13">
                                    {step.description ? (
                                        <p className="max-w-reading text-description text-pretty text-ink-2">
                                            {step.description}
                                        </p>
                                    ) : null}
                                    {step.action || step.secondaryAction ? (
                                        <div className="flex flex-wrap items-center gap-2">
                                            {step.action}
                                            {step.secondaryAction}
                                        </div>
                                    ) : null}
                                </div>
                            ) : null}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

export { OnboardingChecklist };
export type { OnboardingChecklistProps, OnboardingStep };
