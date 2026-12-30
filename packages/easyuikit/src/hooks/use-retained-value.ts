import * as React from 'react';

/**
 * The last non-null `value`. A modal opened for a record keeps showing that record while it
 * animates closed, after the caller has already cleared it.
 *
 * @example const shown = useRetainedValue(editing); // editing: Member | null
 */
export function useRetainedValue<T>(value: T | null | undefined): T | undefined {
    const [kept, setKept] = React.useState<T | undefined>(value ?? undefined);
    if (value != null && value !== kept) setKept(value);
    return value ?? kept;
}
