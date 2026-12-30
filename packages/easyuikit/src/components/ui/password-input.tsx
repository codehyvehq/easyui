'use client';

import * as React from 'react';
import { CheckIcon, EyeIcon, EyeOffIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './input-group.js';

type PasswordStrength = {
    /** 0 (empty) to 4 (strong). */
    score: 0 | 1 | 2 | 3 | 4;
    label: '' | 'Weak' | 'Fair' | 'Good' | 'Strong';
};

const LABELS: Array<PasswordStrength['label']> = ['', 'Weak', 'Fair', 'Good', 'Strong'];

/**
 * A quick strength estimate from length and character variety. It is a nudge for the person
 * typing, not a security check; enforce real rules on the server.
 */
function getPasswordStrength(password: string): PasswordStrength {
    if (!password) return { score: 0, label: '' };
    const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((re) => re.test(password)).length;
    let score = 1;
    if (password.length >= 8 && kinds >= 2) score = 2;
    if (password.length >= 10 && kinds >= 3) score = 3;
    if (password.length >= 14 && kinds >= 3) score = 4;
    if (password.length >= 20) score = Math.max(score, 3);
    const s = score as PasswordStrength['score'];
    return { score: s, label: LABELS[s]! };
}

const BAR_TONE: Record<PasswordStrength['score'], string> = {
    0: '',
    1: 'bg-danger',
    2: 'bg-warning',
    3: 'bg-success',
    4: 'bg-success',
};

/** Four bars and a word that rate a password. Used by {@link PasswordInput} with `showStrength`. */
function PasswordStrengthMeter({
    value,
    className,
    ...props
}: Omit<React.ComponentProps<'div'>, 'children'> & { value: string }) {
    const { score, label } = getPasswordStrength(value);
    return (
        <div
            data-slot="password-strength"
            data-score={score}
            className={cn('flex items-center gap-2', className)}
            {...props}
        >
            <div className="flex flex-1 gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                    <span
                        key={step}
                        className={cn(
                            'h-1 flex-1 rounded-full bg-canvas-sunken transition-colors duration-base ease-standard',
                            step <= score && BAR_TONE[score],
                        )}
                    />
                ))}
            </div>
            <span aria-live="polite" className="w-11 text-right text-meta font-medium text-ink-2">
                {label}
            </span>
        </div>
    );
}

type PasswordRule = { label: string; test: (password: string) => boolean };

const DEFAULT_RULES: ReadonlyArray<PasswordRule> = [
    { label: 'At least 12 characters', test: (password) => password.length >= 12 },
    { label: 'Upper and lower case letters', test: (password) => /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: 'A number or a symbol', test: (password) => /[\d\W_]/.test(password) },
];

/** What a new password needs, each line ticked as soon as it is met. Say only what the server checks. */
function PasswordRules({
    value,
    rules = DEFAULT_RULES,
    className,
    ...props
}: Omit<React.ComponentProps<'ul'>, 'children'> & { value: string; rules?: ReadonlyArray<PasswordRule> }) {
    return (
        <ul data-slot="password-rules" className={cn('flex flex-col gap-1.5 text-description', className)} {...props}>
            {rules.map(({ label, test }) => {
                const isMet = test(value);
                return (
                    <li key={label} className={cn('flex items-center gap-2', isMet ? 'text-ink-2' : 'text-ink-3')}>
                        <span
                            aria-hidden
                            className={cn(
                                'grid size-4 shrink-0 place-items-center rounded-full border transition-colors duration-fast ease-standard',
                                isMet ? 'border-success bg-success text-success-foreground' : 'border-line-strong',
                            )}
                        >
                            {isMet ? <CheckIcon className="size-2.5" strokeWidth={3} /> : null}
                        </span>
                        {label}
                        <span className="sr-only">{isMet ? ', done' : ', still needed'}</span>
                    </li>
                );
            })}
        </ul>
    );
}

type PasswordInputProps = Omit<React.ComponentProps<'input'>, 'size' | 'type'> & {
    /** Field height. */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Show a strength meter under the field, e.g. on sign-up and reset forms. */
    showStrength?: boolean;
    /** Show what the password needs under it, ticked as it is typed. */
    showRules?: boolean;
    /** Class for the outer group (the bordered box). `className` goes on the input. */
    groupClassName?: string;
};

/**
 * A password field with a show/hide button and an optional strength meter. Pair with
 * `autoComplete="current-password"` or `"new-password"`.
 */
function PasswordInput({
    className,
    groupClassName,
    size = 'md',
    showStrength = false,
    showRules = false,
    value,
    defaultValue,
    onChange,
    disabled,
    ...props
}: PasswordInputProps) {
    const [visible, setVisible] = React.useState(false);
    const [inner, setInner] = React.useState(String(defaultValue ?? ''));
    const current = value !== undefined ? String(value) : inner;

    const field = (
        <InputGroup data-slot="password-input" size={size} className={groupClassName}>
            <InputGroupInput
                type={visible ? 'text' : 'password'}
                value={value}
                defaultValue={defaultValue}
                disabled={disabled}
                spellCheck={false}
                autoCapitalize="off"
                onChange={(event) => {
                    if (value === undefined) setInner(event.target.value);
                    onChange?.(event);
                }}
                className={className}
                {...props}
            />
            <InputGroupAddon align="inline-end">
                <InputGroupButton
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                    disabled={disabled}
                    onClick={() => setVisible((v) => !v)}
                >
                    {visible ? <EyeOffIcon strokeWidth={1.75} /> : <EyeIcon strokeWidth={1.75} />}
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
    );

    if (!showStrength && !showRules) return field;

    return (
        <div data-slot="password-input-wrapper" className="flex w-full flex-col gap-2">
            {field}
            {showStrength ? <PasswordStrengthMeter value={current} /> : null}
            {showRules ? <PasswordRules value={current} className="pt-0.5" /> : null}
        </div>
    );
}

export { PasswordInput, PasswordRules, PasswordStrengthMeter, getPasswordStrength };
export type { PasswordInputProps, PasswordRule, PasswordStrength };

export type PasswordRulesProps = React.ComponentProps<typeof PasswordRules>;
export type PasswordStrengthMeterProps = React.ComponentProps<typeof PasswordStrengthMeter>;
