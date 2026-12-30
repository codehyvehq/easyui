/**
 * The look that every field shares, whatever it takes: one frame, one hover, one focus, one error.
 * Each field starts from these, so a text field, a picker and a date beside each other are one set.
 */

/** The frame at rest. */
export const controlFrame =
    'rounded-control border border-line-strong bg-surface text-ink shadow-2xs transition-[color,border-color,box-shadow] duration-fast ease-standard';

/** The states of a field that takes the focus itself. */
export const controlStates =
    'outline-none not-disabled:hover:border-ink-4 focus-visible:border-ring focus-visible:shadow-focus-field disabled:cursor-not-allowed disabled:border-line disabled:bg-surface-sunken disabled:text-ink-3 disabled:shadow-none aria-invalid:border-danger focus-visible:aria-invalid:border-danger focus-visible:aria-invalid:shadow-focus-danger';

/** Heights: toolbar 28, product 32, dialog 36, and 40 for signing in and public pages. */
export const controlHeights = {
    sm: 'h-7 pointer-coarse:h-11 text-description',
    md: 'h-8 pointer-coarse:h-11 text-body',
    lg: 'h-9 pointer-coarse:h-11 text-body',
    xl: 'h-10 pointer-coarse:h-11 text-body',
} as const;

/** The room between the frame and what is in it. */
export const controlPadding = { sm: 'px-2', md: 'px-2.5', lg: 'px-3', xl: 'px-3' } as const;

export type ControlSize = keyof typeof controlHeights;
