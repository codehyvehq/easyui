'use client';

import * as React from 'react';
import { MinusIcon } from 'lucide-react';

import { useControllableState } from '../../hooks/use-controllable-state.js';
import { cn } from '../../lib/utils.js';
import { controlFrame } from './control.js';

/** Digits only. Pass as `pattern` to {@link InputOTP}. */
const REGEXP_ONLY_DIGITS = '^\\d+$';
/** Letters and digits. Pass as `pattern` to {@link InputOTP}. */
const REGEXP_ONLY_DIGITS_AND_CHARS = '^[a-zA-Z0-9]+$';

type SlotState = {
    char: string | null;
    isActive: boolean;
    hasFakeCaret: boolean;
};

type OTPContextValue = {
    slots: Array<SlotState>;
    invalid: boolean;
    disabled: boolean;
};

const OTPContext = React.createContext<OTPContextValue | null>(null);

type InputOTPProps = Omit<
    React.ComponentProps<'input'>,
    'value' | 'defaultValue' | 'onChange' | 'maxLength' | 'pattern' | 'size'
> & {
    /** Number of characters. */
    maxLength: number;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Called once every slot is filled. */
    onComplete?: (value: string) => void;
    /** A regex source each typed or pasted character must match. Defaults to digits. */
    pattern?: string;
    /** Class for the wrapper that holds the groups. `className` goes on the hidden input. */
    containerClassName?: string;
    /** The slots, groups and separators. */
    children: React.ReactNode;
};

/**
 * A one-time code field. One real input sits invisibly over the slots, so typing, paste,
 * backspace, SMS autofill (`autocomplete="one-time-code"`) and screen readers all work as in a
 * plain text field. Lay the slots out with {@link InputOTPGroup}, {@link InputOTPSlot} and
 * {@link InputOTPSeparator}.
 */
function InputOTP({
    maxLength,
    value: valueProp,
    defaultValue = '',
    onChange,
    onComplete,
    pattern = REGEXP_ONLY_DIGITS,
    disabled = false,
    containerClassName,
    className,
    children,
    onFocus,
    onBlur,
    ref,
    ...props
}: InputOTPProps) {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange,
    });
    const [focused, setFocused] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    // Each character is tested on its own, so a whole-string pattern such as `^\d+$` works as is.
    const charRe = React.useMemo(() => new RegExp(pattern), [pattern]);

    const sanitize = (text: string) =>
        Array.from(text.replace(/\s|-/g, ''))
            .filter((c) => charRe.test(c))
            .join('')
            .slice(0, maxLength);

    const update = (next: string) => {
        setValue(next);
        if (next.length === maxLength && next !== value) onComplete?.(next);
    };

    const keepCaretAtEnd = () => {
        const node = inputRef.current;
        if (node) node.setSelectionRange(node.value.length, node.value.length);
    };

    const invalid = props['aria-invalid'] === true || props['aria-invalid'] === 'true';
    const activeIndex = focused ? Math.min(value.length, maxLength - 1) : -1;

    const context = React.useMemo<OTPContextValue>(
        () => ({
            slots: Array.from({ length: maxLength }, (_, i) => ({
                char: value[i] ?? null,
                isActive: i === activeIndex,
                hasFakeCaret: i === activeIndex && value.length < maxLength,
            })),
            invalid,
            disabled,
        }),
        [maxLength, value, activeIndex, invalid, disabled],
    );

    return (
        <OTPContext.Provider value={context}>
            <div
                data-slot="input-otp"
                data-disabled={disabled || undefined}
                className={cn(
                    'relative flex w-fit items-center gap-2 has-disabled:cursor-not-allowed has-disabled:opacity-50',
                    containerClassName,
                )}
            >
                {children}
                <input
                    ref={(node) => {
                        inputRef.current = node;
                        if (typeof ref === 'function') ref(node);
                        else if (ref) ref.current = node;
                    }}
                    type="text"
                    inputMode={pattern === REGEXP_ONLY_DIGITS ? 'numeric' : 'text'}
                    autoComplete="one-time-code"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={maxLength}
                    disabled={disabled}
                    value={value}
                    onChange={(event) => update(sanitize(event.target.value))}
                    onPaste={(event) => {
                        event.preventDefault();
                        update(sanitize(event.clipboardData.getData('text')));
                    }}
                    onFocus={(event) => {
                        setFocused(true);
                        keepCaretAtEnd();
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setFocused(false);
                        onBlur?.(event);
                    }}
                    onSelect={keepCaretAtEnd}
                    className={cn(
                        'absolute inset-0 h-full w-full cursor-text bg-transparent font-mono text-transparent caret-transparent outline-none selection:bg-transparent disabled:cursor-not-allowed',
                        className,
                    )}
                    {...props}
                />
            </div>
        </OTPContext.Provider>
    );
}

/** A run of slots that share edges. */
function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="input-otp-group" className={cn('flex min-w-0 items-center gap-2', className)} {...props} />;
}

/** One character cell. `index` is its position in the code, from 0. */
function InputOTPSlot({ index, className, ...props }: React.ComponentProps<'div'> & { index: number }) {
    const context = React.useContext(OTPContext);
    const slot = context?.slots[index];
    const isActive = slot?.isActive ?? false;

    return (
        <div
            data-slot="input-otp-slot"
            data-active={isActive || undefined}
            aria-hidden="true"
            className={cn(
                controlFrame,
                'pointer-events-none relative flex h-11 w-10 min-w-0 items-center justify-center text-figure-sm tabular-nums',
                isActive && 'border-ring shadow-focus-field',
                context?.invalid && 'border-danger',
                context?.invalid && isActive && 'shadow-focus-danger',
                className,
            )}
            {...props}
        >
            {slot?.char}
            {slot?.hasFakeCaret ? (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="h-5 w-px animate-caret-blink bg-ink" />
                </span>
            ) : null}
        </div>
    );
}

/** A dash between slot groups, e.g. in a 3 + 3 code. */
function InputOTPSeparator({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div role="separator" data-slot="input-otp-separator" className={cn('text-ink-4', className)} {...props}>
            <MinusIcon className="size-3.5" strokeWidth={1.75} />
        </div>
    );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS };
export type { InputOTPProps };

export type InputOTPGroupProps = React.ComponentProps<typeof InputOTPGroup>;
export type InputOTPSeparatorProps = React.ComponentProps<typeof InputOTPSeparator>;
export type InputOTPSlotProps = React.ComponentProps<typeof InputOTPSlot>;
