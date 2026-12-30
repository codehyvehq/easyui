import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge, taught the theme's custom names.
 *
 * It only knows Tailwind's own scales, so it would read `text-page-title` as
 * a text colour and drop it when a `text-ink` came later in the same `cn()`,
 * or let `shadow-popover` and `shadow-md` both survive. Registering them puts
 * each name in the right conflict group.
 */
type CustomGroup = 'control-h' | 'control-size' | 'icon-size';

const twMerge = extendTailwindMerge<CustomGroup>({
    extend: {
        theme: {
            radius: ['xs', 'control', 'card', 'panel', '4xl'],
            shadow: ['popover', 'overlay', 'toast', 'tooltip', 'sticky', 'focus', 'focus-field', 'focus-inset'],
            'inset-shadow': ['control', 'field', 'key', 'key-on-dark', 'pressed'],
            ease: [
                'standard',
                'emphasized',
                'reveal',
                'reel',
                'overshoot',
                'accelerate',
                'spring',
                'out-quad',
                'out-cubic',
                'out-quart',
                'out-quint',
                'out-expo',
                'out-circ',
                'in-out-quad',
                'in-out-cubic',
                'in-out-quart',
                'in-out-quint',
                'in-out-expo',
                'in-out-circ',
                'in-quad',
                'in-cubic',
                'in-quart',
                'in-quint',
                'in-expo',
                'in-circ',
            ],
            tracking: ['label', 'micro', 'kicker', 'chip', 'display'],
            container: ['reading', 'settings', 'page', 'landing', 'wide'],
            animate: [
                'fade',
                'fade-out',
                'rise',
                'scale-in',
                'pop-in',
                'slide-up',
                'screen-in',
                'screen-out',
                'reveal',
                'block-reveal',
                'line-reveal',
                'stream-in',
                'chip-in',
                'mark-in',
                'mark-pop',
                'dialog-in',
                'dialog-out',
                'popover-in',
                'popover-out',
                'tooltip-in',
                'tooltip-out',
                'accordion-down',
                'accordion-up',
                'expand-rows',
                'collapse-rows',
                'shimmer',
                'shimmer-text',
                'pulse-ring',
                'caret-blink',
                'spin-slow',
                'bar-fill',
                'arc-fill',
                'reel-spin',
                'drift',
                'marquee',
                'sparkle',
                'glint',
                'border-sheen',
            ],
        },
        classGroups: {
            'font-size': [
                {
                    text: [
                        'micro',
                        'caption',
                        'meta',
                        'description',
                        'body',
                        'body-lg',
                        'reading',
                        'lead',
                        'section-title',
                        'page-title',
                        'figure',
                        'figure-sm',
                        'kicker',
                        'chip',
                        'h1',
                        'h2',
                        'h3',
                        'h4',
                        'display',
                        'display-lg',
                        'display-xl',
                        'hero',
                    ],
                },
            ],
            duration: [
                {
                    duration: [
                        'instant',
                        'micro',
                        'fast',
                        'base',
                        'moderate',
                        'slow',
                        'slower',
                        'max',
                        'enter',
                        'exit',
                        'exit-fast',
                        'overlay-in',
                        'overlay-out',
                    ],
                },
            ],
            h: [{ h: ['row', 'row-lg', 'table-row', 'table-row-lg', 'header'] }],
            'control-h': [{ 'h-control': ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] }],
            'control-size': [{ 'size-control': ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] }],
            'icon-size': [
                {
                    'size-icon': ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'tile', 'tile-lg'],
                },
            ],
            'border-w': [{ border: ['hairline', 'thin'] }],
            z: [
                {
                    z: ['base', 'raised', 'sticky', 'header', 'overlay', 'modal', 'popover', 'toast', 'tooltip'],
                },
            ],
        },
        conflictingClassGroups: {
            'control-h': ['h', 'size'],
            'control-size': ['size', 'w', 'h', 'control-h'],
            'icon-size': ['size', 'w', 'h'],
        },
    },
});

/**
 * Merges class names, letting later Tailwind utilities win over earlier ones.
 *
 * @param inputs - Class values to combine; strings, conditionals and arrays as supported by `clsx`.
 * @returns The merged class name string.
 */
export function cn(...inputs: Array<ClassValue>) {
    return twMerge(clsx(inputs));
}
