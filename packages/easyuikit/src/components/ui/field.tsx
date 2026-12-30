'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { Label } from './label.js';

type FieldContextValue = {
    controlId: string;
    descriptionId: string;
    errorId: string;
    invalid: boolean;
    disabled: boolean;
    hasDescription: boolean;
    hasError: boolean;
    register: (part: 'description' | 'error', present: boolean) => void;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

/**
 * The ids and state of the nearest {@link Field}, for wiring a custom control by hand. Returns
 * `null` outside a field.
 */
function useField() {
    return React.useContext(FieldContext);
}

/** Class variants for {@link Field}. */
const fieldVariants = cva('group/field flex w-full gap-1.5', {
    variants: {
        orientation: {
            vertical: 'flex-col [&>*]:w-full [&>.sr-only]:w-px',
            horizontal:
                'flex-row items-center justify-between gap-4 has-[>[data-slot=field-content]]:items-start [&>[data-slot=field-label]]:flex-auto',
        },
    },
    defaultVariants: { orientation: 'vertical' },
});

type FieldProps = React.ComponentProps<'div'> &
    VariantProps<typeof fieldVariants> & {
        /** Id given to the control inside {@link FieldControl}. Generated when left out. */
        controlId?: string;
        /** Marks the control invalid and wires the error to it. */
        invalid?: boolean;
        /** Dims the label and disables the control inside {@link FieldControl}. */
        disabled?: boolean;
    };

/**
 * One form field: a label, a control, and an optional description and error. Wrap the control in
 * {@link FieldControl} and the ids, `aria-describedby` and `aria-invalid` are wired for you.
 */
function Field({
    className,
    orientation = 'vertical',
    controlId,
    invalid = false,
    disabled = false,
    ...props
}: FieldProps) {
    const autoId = React.useId();
    const id = controlId ?? `field-${autoId}`;
    const [parts, setParts] = React.useState({
        description: false,
        error: false,
    });

    const register = React.useCallback((part: 'description' | 'error', present: boolean) => {
        setParts((prev) => (prev[part] === present ? prev : { ...prev, [part]: present }));
    }, []);

    const value = React.useMemo<FieldContextValue>(
        () => ({
            controlId: id,
            descriptionId: `${id}-description`,
            errorId: `${id}-error`,
            invalid,
            disabled,
            hasDescription: parts.description,
            hasError: parts.error,
            register,
        }),
        [id, invalid, disabled, parts, register],
    );

    return (
        <FieldContext.Provider value={value}>
            <div
                role="group"
                data-slot="field"
                data-orientation={orientation}
                data-invalid={invalid || undefined}
                data-disabled={disabled || undefined}
                className={cn(fieldVariants({ orientation }), className)}
                {...props}
            />
        </FieldContext.Provider>
    );
}

type FieldLabelProps = React.ComponentProps<typeof Label> & {
    /** Marks the field as optional with a quiet "Optional" after the label. */
    optional?: boolean;
    /** At the end of the same line, such as a "Forgot password?" link or a count of characters. */
    action?: React.ReactNode;
};

/**
 * The field's label. Points at the field's control unless `htmlFor` is given. Mark the few
 * optional fields in a mostly required form with `optional`, rather than starring required ones.
 */
function FieldLabel({ className, htmlFor, optional = false, action, children, ...props }: FieldLabelProps) {
    const field = useField();
    const label = (
        <Label
            data-slot="field-label"
            htmlFor={htmlFor ?? field?.controlId}
            className={cn('group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:w-full', className)}
            {...props}
        >
            {children}
            {optional ? (
                <>
                    {' '}
                    <span data-slot="field-label-optional" className="font-normal text-ink-3">
                        Optional
                    </span>
                </>
            ) : null}
        </Label>
    );
    if (!action) return label;
    return (
        <div data-slot="field-label-row" className="flex items-center justify-between gap-3">
            {label}
            <div className="shrink-0 text-description text-ink-3 tabular-nums">{action}</div>
        </div>
    );
}

/**
 * Passes the field's id, description and error ids, invalid and disabled state to its single
 * child control. It adds no element and no `data-slot` of its own, so the child keeps its own.
 */
function FieldControl(props: React.ComponentProps<typeof Slot.Root>) {
    const field = useField();
    if (!field) return <Slot.Root {...props} />;

    const describedBy =
        [
            field.hasDescription ? field.descriptionId : null,
            field.hasError ? field.errorId : null,
            (props as { 'aria-describedby'?: string })['aria-describedby'],
        ]
            .filter(Boolean)
            .join(' ') || undefined;

    return (
        <Slot.Root
            id={field.controlId}
            aria-invalid={field.invalid || undefined}
            {...(field.disabled ? { disabled: true } : null)}
            {...props}
            aria-describedby={describedBy}
        />
    );
}

/** Groups a label and description, e.g. on the left of a horizontal field. */
function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="field-content" className={cn('flex flex-1 flex-col gap-0.5', className)} {...props} />;
}

/** Tells the field a description or error is rendered, so the control's `aria-describedby` lists it. */
function usePresence(part: 'description' | 'error', present: boolean) {
    const field = useField();
    const register = field?.register;
    React.useLayoutEffect(() => {
        if (!register) return;
        register(part, present);
        return () => register(part, false);
    }, [register, part, present]);
}

/** Helper copy under the label or control. Keep it to one useful sentence. */
function FieldDescription({ className, id, ...props }: React.ComponentProps<'p'>) {
    const field = useField();
    usePresence('description', true);
    return (
        <p
            data-slot="field-description"
            id={id ?? field?.descriptionId}
            className={cn('text-description text-ink-3 group-data-[disabled=true]/field:opacity-50', className)}
            {...props}
        />
    );
}

type FieldErrorProps = React.ComponentProps<'p'> & {
    /** Errors from a form library; the first message is shown. `children` wins when given. */
    errors?: Array<{ message?: string } | undefined>;
};

/** A one-line validation message. Renders nothing when there is no message. */
function FieldError({ className, id, errors, children, ...props }: FieldErrorProps) {
    const field = useField();
    const message = children ?? errors?.find((e) => e?.message)?.message;
    usePresence('error', Boolean(message));
    if (!message) return null;

    return (
        <p
            role="alert"
            data-slot="field-error"
            id={id ?? field?.errorId}
            className={cn('flex items-start gap-1.5 text-description text-danger-ink', className)}
            {...props}
        >
            <CircleAlertIcon aria-hidden strokeWidth={1.75} className="mt-0.5 size-3.5 shrink-0" />
            <span>{message}</span>
        </p>
    );
}

/** What was checked and is right, such as "This address is free". */
function FieldSuccess({ className, id, children, ...props }: React.ComponentProps<'p'>) {
    const field = useField();
    usePresence('description', true);
    return (
        <p
            role="status"
            data-slot="field-success"
            id={id ?? field?.descriptionId}
            className={cn('flex items-start gap-1.5 text-description text-success-ink', className)}
            {...props}
        >
            <CircleCheckIcon aria-hidden strokeWidth={1.75} className="mt-0.5 size-3.5 shrink-0" />
            <span>{children}</span>
        </p>
    );
}

/** Stacks fields with the standard vertical rhythm. */
function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="field-group"
            className={cn('flex w-full flex-col gap-5 [&>[data-slot=field-group]]:gap-4', className)}
            {...props}
        />
    );
}

/** A `<fieldset>` for related fields, titled by {@link FieldLegend}. */
function FieldSet({ className, ...props }: React.ComponentProps<'fieldset'>) {
    return (
        <fieldset
            data-slot="field-set"
            className={cn('flex min-w-0 flex-col gap-4 disabled:opacity-50', className)}
            {...props}
        />
    );
}

/** The title of a {@link FieldSet}. `variant="label"` sizes it like a field label. */
function FieldLegend({
    className,
    variant = 'legend',
    ...props
}: React.ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) {
    return (
        <legend
            data-slot="field-legend"
            data-variant={variant}
            className={cn(
                'mb-1 text-ink',
                variant === 'legend' ? 'text-section-title' : 'text-body font-medium',
                className,
            )}
            {...props}
        />
    );
}

export {
    Field,
    FieldContent,
    FieldControl,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
    FieldSuccess,
    fieldVariants,
    useField,
};
export type { FieldProps, FieldErrorProps, FieldLabelProps };

export type FieldContentProps = React.ComponentProps<typeof FieldContent>;
export type FieldControlProps = React.ComponentProps<typeof FieldControl>;
export type FieldDescriptionProps = React.ComponentProps<typeof FieldDescription>;
export type FieldGroupProps = React.ComponentProps<typeof FieldGroup>;
export type FieldLegendProps = React.ComponentProps<typeof FieldLegend>;
export type FieldSetProps = React.ComponentProps<typeof FieldSet>;
export type FieldSuccessProps = React.ComponentProps<typeof FieldSuccess>;
