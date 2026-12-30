/**
 * Typed index of the design tokens: names, static values and intended use.
 *
 * The CSS in `src/styles/` is the source of truth for values; this file is the single list the
 * docs app renders from (swatches read colours live with `getComputedStyle`, so dark mode and
 * accents show correctly). Class names are written out in full so Tailwind's scanner sees them.
 */
import { durationMs, easeCss, springCss } from './motion.js';

/* ---------------------------------------------------------------- colour */

export const scaleSteps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

/** Primitive 12-step scales (plus a1–a12 alpha). `neutral` is ink-tinted. */
export const colorScales = [
    { name: 'neutral', label: 'Neutral (ink-tinted)' },
    { name: 'blue', label: 'Blue (default accent)' },
    { name: 'green', label: 'Green' },
    { name: 'orange', label: 'Orange' },
    { name: 'red', label: 'Red' },
    { name: 'iris', label: 'Iris' },
    { name: 'sky', label: 'Sky' },
    { name: 'pink', label: 'Pink' },
    { name: 'plum', label: 'Plum' },
    { name: 'lime', label: 'Lime' },
    { name: 'jade', label: 'Jade' },
    { name: 'amber', label: 'Amber' },
    { name: 'brown', label: 'Brown' },
    { name: 'indigo', label: 'Indigo' },
] as const;

export type ColorScaleName = (typeof colorScales)[number]['name'];

/** Step roles shared by every 12-step scale. */
export const scaleStepRoles: Record<number, string> = {
    1: 'App background',
    2: 'Subtle background',
    3: 'Element background',
    4: 'Hovered element',
    5: 'Active element',
    6: 'Subtle border',
    7: 'Border',
    8: 'Strong border, focus',
    9: 'Solid fill',
    10: 'Hovered solid',
    11: 'Low-contrast text',
    12: 'High-contrast text',
};

export type SemanticColor = {
    /** Token name without the `--color-` prefix. */
    name: string;
    role: string;
    /** Background the contrast ratio is checked against (token name). */
    on?: string;
    /** Minimum ratio the role must clear: 4.5 text, 3 non-text, 0 decorative. */
    min?: number;
};

export type SemanticGroup = {
    group: string;
    description: string;
    tokens: Array<SemanticColor>;
};

export const semanticColors: Array<SemanticGroup> = [
    {
        group: 'Ink',
        description: 'Text ramp. Anything a person reads stops at ink-3.',
        tokens: [
            {
                name: 'ink',
                role: 'Primary copy, headings, values',
                on: 'surface',
                min: 4.5,
            },
            {
                name: 'ink-2',
                role: 'Secondary copy, descriptions',
                on: 'surface',
                min: 4.5,
            },
            {
                name: 'ink-3',
                role: 'Tertiary: captions, meta, timestamps',
                on: 'canvas-sunken',
                min: 4.5,
            },
            {
                name: 'ink-4',
                role: 'Icons, placeholders, disabled. Not text',
                on: 'surface',
                min: 3,
            },
            { name: 'ink-5', role: 'Decorative lines only', on: 'surface', min: 0 },
        ],
    },
    {
        group: 'Surfaces',
        description: 'Cards float on the canvas; sunken wells sit inside cards.',
        tokens: [
            { name: 'surface', role: 'Cards, page content' },
            { name: 'surface-raised', role: 'Popovers, dialogs, menus' },
            { name: 'surface-sunken', role: 'Wells and footers inside a card' },
            { name: 'canvas', role: 'App backdrop behind the content card' },
            { name: 'canvas-sunken', role: 'Muted fills, secondary buttons, chips' },
        ],
    },
    {
        group: 'Lines',
        description: 'Borders and dividers.',
        tokens: [
            {
                name: 'line',
                role: 'Default border, card edges',
                on: 'surface',
                min: 0,
            },
            {
                name: 'line-2',
                role: 'Subtle divider inside a card',
                on: 'surface',
                min: 0,
            },
            {
                name: 'line-strong',
                role: 'Inputs, emphasised edges',
                on: 'surface',
                min: 0,
            },
        ],
    },
    {
        group: 'Interaction',
        description: 'Alpha plates: they darken whatever they sit on.',
        tokens: [
            { name: 'hover', role: 'Hover plate (rows, ghost buttons, menu items)' },
            { name: 'hover-subtle', role: 'Quiet hover, table rows' },
            { name: 'pressed', role: 'Pressed plate' },
            { name: 'selected', role: 'Selected row or item' },
            { name: 'disabled', role: 'Disabled fill' },
            { name: 'scrim', role: 'Overlay behind every modal, no blur' },
            { name: 'selection', role: 'Text selection' },
            { name: 'focus-halo', role: '3px halo around focused controls' },
        ],
    },
    {
        group: 'Action',
        description: 'The main button. Does not change with the accent.',
        tokens: [
            { name: 'action', role: 'Primary button fill', on: 'action-foreground', min: 4.5 },
            { name: 'action-hover', role: 'Primary button on hover', on: 'action-foreground', min: 4.5 },
            { name: 'action-foreground', role: 'Text on a primary button' },
        ],
    },
    {
        group: 'Navy',
        description: 'Dark sections and tooltips. Does not change with the accent.',
        tokens: [
            {
                name: 'navy',
                role: 'Dark sections, tooltip fill',
                on: 'navy-foreground',
                min: 4.5,
            },
            { name: 'navy-deep', role: 'The darkest sections' },
            { name: 'navy-raised', role: 'Hover on navy, raised dark cards' },
            { name: 'navy-foreground', role: 'Text on navy' },
        ],
    },
    {
        group: 'Brand',
        description: 'The accent family. Swapped by data-accent.',
        tokens: [
            {
                name: 'brand',
                role: 'Fills, bars, icons, large text',
                on: 'surface',
                min: 3,
            },
            { name: 'brand-bright', role: 'Hover on brand fills; accent on navy' },
            {
                name: 'brand-deep',
                role: 'Small text, filled controls with labels',
                on: 'surface',
                min: 4.5,
            },
            { name: 'brand-bg', role: 'Tinted surface' },
            { name: 'brand-line', role: 'Tinted border' },
            { name: 'brand-soft', role: 'Quiet fills, progress tracks' },
            { name: 'brand-a3', role: 'Selected / tag fill (alpha)' },
            { name: 'brand-a5', role: 'Focus halo (alpha)' },
        ],
    },
    ...(['success', 'warning', 'danger', 'info', 'feature'] as const).map((s) => ({
        group: s.charAt(0).toUpperCase() + s.slice(1),
        description:
            s === 'feature'
                ? 'New, beta and assisted features.'
                : `Status family. ${s}-ink is text and must clear 4.5:1 on ${s}-bg.`,
        tokens: [
            { name: s, role: 'Solid: dot, icon, fill', on: 'surface', min: 3 },
            { name: `${s}-bg`, role: 'Tinted background' },
            { name: `${s}-ink`, role: 'Text', on: `${s}-bg`, min: 4.5 },
            { name: `${s}-line`, role: 'Tinted border' },
            { name: `${s}-foreground`, role: `Text on a ${s} fill`, on: s, min: 3 },
        ],
    })),
    {
        group: 'Charts',
        description: 'Categorical, fixed across accents.',
        tokens: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
            name: `chart-${n}`,
            role: `Series ${n}`,
        })),
    },
];

/** shadcn semantic API and what it maps onto. */
export const shadcnMap: Array<{ name: string; maps: string }> = [
    { name: 'background', maps: 'surface' },
    { name: 'foreground', maps: 'ink' },
    { name: 'card', maps: 'surface' },
    { name: 'card-foreground', maps: 'ink' },
    { name: 'popover', maps: 'surface-raised' },
    { name: 'popover-foreground', maps: 'ink' },
    { name: 'primary', maps: 'action' },
    { name: 'primary-hover', maps: 'action-hover' },
    { name: 'primary-foreground', maps: 'action-foreground' },
    { name: 'secondary', maps: 'canvas-sunken' },
    { name: 'secondary-foreground', maps: 'ink' },
    { name: 'muted', maps: 'canvas-sunken' },
    { name: 'muted-foreground', maps: 'ink-3' },
    { name: 'accent', maps: 'hover' },
    { name: 'accent-foreground', maps: 'ink' },
    { name: 'destructive', maps: 'danger' },
    { name: 'destructive-foreground', maps: 'danger-foreground' },
    { name: 'border', maps: 'line' },
    { name: 'input', maps: 'line-strong' },
    { name: 'ring', maps: 'brand' },
    { name: 'sidebar', maps: 'canvas' },
    { name: 'sidebar-foreground', maps: 'ink-2' },
    { name: 'sidebar-primary', maps: 'action' },
    { name: 'sidebar-accent', maps: 'surface (dark: canvas-sunken)' },
    { name: 'sidebar-border', maps: 'line' },
    { name: 'sidebar-ring', maps: 'brand' },
];

export const accents = [
    'blue',
    'slate',
    'green',
    'teal',
    'cyan',
    'sky',
    'indigo',
    'violet',
    'purple',
    'fuchsia',
    'pink',
    'rose',
    'orange',
    'amber',
] as const;
export type Accent = (typeof accents)[number];
export const defaultAccent: Accent = 'blue';

/* ------------------------------------------------------------ typography */

export type TypeRole = {
    name: string;
    className: string;
    size: string;
    lineHeight: string;
    tracking: string;
    weight: number;
    use: string;
    kind: 'product' | 'marketing';
};

export const typeRoles: Array<TypeRole> = [
    {
        kind: 'product',
        name: 'page-title',
        className: 'text-page-title',
        size: '24px',
        lineHeight: '32px',
        tracking: '0',
        weight: 500,
        use: 'One per page',
    },
    {
        kind: 'product',
        name: 'section-title',
        className: 'text-section-title',
        size: '16px',
        lineHeight: '24px',
        tracking: '0',
        weight: 500,
        use: 'Section and card titles',
    },
    {
        kind: 'product',
        name: 'lead',
        className: 'text-lead',
        size: '18px',
        lineHeight: '28px',
        tracking: '-0.1px',
        weight: 400,
        use: 'Intro paragraph',
    },
    {
        kind: 'product',
        name: 'reading',
        className: 'text-reading',
        size: '16px',
        lineHeight: '28px',
        tracking: '-0.08px',
        weight: 400,
        use: 'Long-form text',
    },
    {
        kind: 'product',
        name: 'body-lg',
        className: 'text-body-lg',
        size: '15px',
        lineHeight: '24px',
        tracking: '-0.04px',
        weight: 400,
        use: 'Roomy body, dialogs',
    },
    {
        kind: 'product',
        name: 'body',
        className: 'text-body',
        size: '14px',
        lineHeight: '20px',
        tracking: '0',
        weight: 400,
        use: 'Default body, inputs, menus',
    },
    {
        kind: 'product',
        name: 'description',
        className: 'text-description',
        size: '13px',
        lineHeight: '20px',
        tracking: '0',
        weight: 400,
        use: 'Descriptions, dense UI, buttons',
    },
    {
        kind: 'product',
        name: 'meta',
        className: 'text-meta',
        size: '12px',
        lineHeight: '16px',
        tracking: '0',
        weight: 400,
        use: 'Metadata, tooltips, help',
    },
    {
        kind: 'product',
        name: 'caption',
        className: 'text-caption',
        size: '11px',
        lineHeight: '16px',
        tracking: '0.02px',
        weight: 400,
        use: 'Captions, badges',
    },
    {
        kind: 'product',
        name: 'micro',
        className: 'text-micro',
        size: '10px',
        lineHeight: '16px',
        tracking: '0.04px',
        weight: 500,
        use: 'Counters, axis ticks. Never body copy',
    },
    {
        kind: 'marketing',
        name: 'display-xl',
        className: 'text-display-xl',
        size: 'clamp(64px, 10vw, 128px)',
        lineHeight: '1',
        tracking: '-0.04em',
        weight: 500,
        use: 'One-word statements',
    },
    {
        kind: 'marketing',
        name: 'display-lg',
        className: 'text-display-lg',
        size: 'clamp(56px, 7.5vw, 96px)',
        lineHeight: '1',
        tracking: '-0.04em',
        weight: 500,
        use: 'Campaign hero',
    },
    {
        kind: 'marketing',
        name: 'display',
        className: 'text-display',
        size: 'clamp(48px, 6vw, 64px)',
        lineHeight: '1',
        tracking: '-0.035em',
        weight: 500,
        use: 'Hero headline (alias: hero)',
    },
    {
        kind: 'marketing',
        name: 'h1',
        className: 'text-h1',
        size: 'clamp(40px, 5vw, 56px)',
        lineHeight: '1.04',
        tracking: '-0.035em',
        weight: 500,
        use: 'Page headline',
    },
    {
        kind: 'marketing',
        name: 'h2',
        className: 'text-h2',
        size: 'clamp(32px, 3.6vw, 48px)',
        lineHeight: '1.08',
        tracking: '-0.03em',
        weight: 500,
        use: 'Section headline',
    },
    {
        kind: 'marketing',
        name: 'h3',
        className: 'text-h3',
        size: 'clamp(24px, 3vw, 32px)',
        lineHeight: '1.12',
        tracking: '-0.03em',
        weight: 500,
        use: 'Sub-section',
    },
    {
        kind: 'marketing',
        name: 'h4',
        className: 'text-h4',
        size: '20px',
        lineHeight: '28px',
        tracking: '-0.12px',
        weight: 500,
        use: 'Card headline',
    },
    {
        kind: 'marketing',
        name: 'kicker',
        className: 'text-kicker',
        size: '12px',
        lineHeight: '16px',
        tracking: '0.08em',
        weight: 500,
        use: 'Uppercase eyebrow',
    },
    {
        kind: 'marketing',
        name: 'chip',
        className: 'text-chip',
        size: '11px',
        lineHeight: '16px',
        tracking: '0.06em',
        weight: 500,
        use: 'Uppercase chip label',
    },
];

export const fontFamilies = [
    {
        name: 'sans',
        className: 'font-sans',
        value: 'Inter, system-ui',
        use: 'Everything people read',
    },
    {
        name: 'mono',
        className: 'font-mono',
        value: 'ui-monospace, SF Mono, Menlo',
        use: 'Codes, secrets, snippets',
    },
    {
        name: 'serif',
        className: 'font-serif',
        value: 'ui-serif, Georgia',
        use: 'Editorial quotes (rare)',
    },
    {
        name: 'display',
        className: 'font-display',
        value: '= sans',
        use: 'Marketing headlines; swap for a licensed face',
    },
] as const;

export const fontWeights = [
    { name: 'normal', value: 400, use: 'Body, labels, buttons' },
    { name: 'medium', value: 500, use: 'Titles, headings, emphasis' },
    { name: 'semibold', value: 600, use: 'Numbers in stat tiles, rare emphasis' },
] as const;

/* ------------------------------------------------------- space and size */

/** Tailwind spacing steps in use (4px grid). */
export const spacingScale = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 10, 12, 14, 16, 20, 24].map((step) => ({
    step,
    px: step * 4,
    className: `p-${step}`,
}));

export const controlSizes = [
    {
        name: 'xs',
        px: 24,
        className: 'h-control-xs',
        use: 'Inline actions, chips',
    },
    {
        name: 'sm',
        px: 28,
        className: 'h-control-sm',
        use: 'Toolbars, dense forms',
    },
    {
        name: 'md',
        px: 32,
        className: 'h-control-md',
        use: 'Default button and input',
    },
    {
        name: 'lg',
        px: 36,
        className: 'h-control-lg',
        use: 'Prominent forms, auth',
    },
    {
        name: 'xl',
        px: 40,
        className: 'h-control-xl',
        use: 'Touch-first, onboarding',
    },
    { name: '2xl', px: 48, className: 'h-control-2xl', use: 'Marketing CTA' },
] as const;

export const rowSizes = [
    {
        name: 'row',
        px: 32,
        className: 'h-row',
        use: 'Menu, command and sidebar rows',
    },
    { name: 'row-lg', px: 40, className: 'h-row-lg', use: 'List rows' },
    {
        name: 'table-row',
        px: 44,
        className: 'h-table-row',
        use: 'Table rows and header',
    },
    {
        name: 'table-row-lg',
        px: 60,
        className: 'h-table-row-lg',
        use: 'Two-line table rows',
    },
    {
        name: 'header',
        px: 56,
        className: 'h-header',
        use: 'Dialog, drawer and page headers',
    },
] as const;

export const iconSizes = [
    {
        name: 'xs',
        px: 12,
        className: 'size-icon-xs',
        use: 'Inside xs controls, badges',
    },
    {
        name: 'sm',
        px: 14,
        className: 'size-icon-sm',
        use: 'Dense rows (size-3.5)',
    },
    { name: 'md', px: 16, className: 'size-icon-md', use: 'Default (size-4)' },
    {
        name: 'lg',
        px: 18,
        className: 'size-icon-lg',
        use: 'Empty states, nav rail',
    },
    { name: 'xl', px: 20, className: 'size-icon-xl', use: 'Feature lists' },
    { name: '2xl', px: 24, className: 'size-icon-2xl', use: 'Marketing' },
    {
        name: 'tile',
        px: 28,
        className: 'size-icon-tile',
        use: 'Icon plate in toasts',
    },
    {
        name: 'tile-lg',
        px: 36,
        className: 'size-icon-tile-lg',
        use: 'Icon plate in empty states',
    },
] as const;

export const containers = [
    {
        name: 'reading',
        value: '42rem',
        className: 'max-w-reading',
        use: 'Prose, leads',
    },
    {
        name: 'settings',
        value: '48rem',
        className: 'max-w-settings',
        use: 'Settings pages, forms',
    },
    {
        name: 'page',
        value: '1120px',
        className: 'max-w-page',
        use: 'Marketing and app pages (alias: landing)',
    },
    {
        name: 'wide',
        value: '1400px',
        className: 'max-w-wide',
        use: 'Dashboards, data tables',
    },
] as const;

export const breakpoints = [
    { name: 'sm', value: '640px' },
    { name: 'md', value: '768px' },
    { name: 'lg', value: '1024px' },
    { name: 'xl', value: '1280px' },
    { name: '2xl', value: '1536px' },
] as const;

/* --------------------------------------------------- shape and elevation */

export const radii = [
    { name: 'xs', px: 2, className: 'rounded-xs', use: 'Focus marks, tiny bars' },
    {
        name: 'sm',
        px: 4,
        className: 'rounded-sm',
        use: 'Checkbox, kbd, xs controls',
    },
    {
        name: 'md',
        px: 6,
        className: 'rounded-md',
        use: 'Buttons, inputs, menu items (= control)',
    },
    {
        name: 'lg',
        px: 8,
        className: 'rounded-lg',
        use: 'Icon plates, lg controls, popovers',
    },
    { name: 'xl', px: 10, className: 'rounded-xl', use: 'Cards (= card)' },
    {
        name: '2xl',
        px: 12,
        className: 'rounded-2xl',
        use: 'Dialogs, panels (= panel)',
    },
    { name: '3xl', px: 16, className: 'rounded-3xl', use: 'Toasts, large media' },
    {
        name: '4xl',
        px: 24,
        className: 'rounded-4xl',
        use: 'Floating drawers, marketing frames',
    },
    {
        name: 'full',
        px: 9999,
        className: 'rounded-full',
        use: 'Pills, avatars, dots',
    },
] as const;

export const radiusAliases = [
    { name: 'control', px: 6, className: 'rounded-control' },
    { name: 'card', px: 10, className: 'rounded-card' },
    { name: 'panel', px: 12, className: 'rounded-panel' },
] as const;

export const borderWidths = [
    {
        name: 'hairline',
        value: '0.5px',
        className: 'border-hairline',
        use: 'Edge rings on 2x screens',
    },
    {
        name: 'thin',
        value: '0.75px',
        className: 'border-thin',
        use: 'Key caps, field ring',
    },
    {
        name: 'default',
        value: '1px',
        className: 'border',
        use: 'Dividers, cards, inputs',
    },
    {
        name: 'thick',
        value: '2px',
        className: 'border-2',
        use: 'Selected cards, focus marks',
    },
] as const;

export const shadows = [
    {
        name: '2xs',
        className: 'shadow-2xs',
        use: 'Bordered cards (with border-line)',
    },
    { name: 'xs', className: 'shadow-xs', use: 'Buttons, inputs' },
    {
        name: 'sm',
        className: 'shadow-sm',
        use: 'Borderless card edge with depth',
    },
    { name: 'md', className: 'shadow-md', use: 'Raised cards, shadowed inputs' },
    { name: 'lg', className: 'shadow-lg', use: 'Hover lift' },
    { name: 'xl', className: 'shadow-xl', use: 'Floating panels' },
    {
        name: 'popover',
        className: 'shadow-popover',
        use: 'Popovers, menus, comboboxes',
    },
    { name: 'overlay', className: 'shadow-overlay', use: 'Dialogs, sheets' },
    { name: 'toast', className: 'shadow-toast', use: 'Toasts' },
    {
        name: 'tooltip',
        className: 'shadow-tooltip',
        use: 'Tooltips (no side spill)',
    },
    {
        name: 'sticky',
        className: 'shadow-sticky',
        use: 'Pinned table column edge',
    },
    {
        name: 'focus',
        className: 'shadow-focus',
        use: 'Focus halo (3px brand alpha)',
    },
] as const;

export const insetShadows = [
    {
        name: 'control',
        className: 'inset-shadow-control',
        use: '0.5px button ring',
    },
    {
        name: 'field',
        className: 'inset-shadow-field',
        use: '0.75px input ring at rest',
    },
    { name: 'key', className: 'inset-shadow-key', use: 'Keyboard caps' },
    {
        name: 'key-on-dark',
        className: 'inset-shadow-key-on-dark',
        use: 'Key caps on navy',
    },
    {
        name: 'pressed',
        className: 'inset-shadow-pressed',
        use: 'Pressed control',
    },
] as const;

export const zIndex = [
    { name: 'base', value: 0, use: 'In-flow content' },
    { name: 'raised', value: 1, use: 'Lift one sibling over another' },
    { name: 'sticky', value: 10, use: 'Sticky table headers, columns' },
    { name: 'header', value: 20, use: 'App header, rail' },
    { name: 'overlay', value: 40, use: 'Scrims' },
    { name: 'modal', value: 50, use: 'Dialogs, sheets, drawers' },
    {
        name: 'popover',
        value: 60,
        use: 'Menus and popovers (above modals they open from)',
    },
    { name: 'toast', value: 70, use: 'Toasts (visible over an open dialog)' },
    { name: 'tooltip', value: 80, use: 'Tooltips, always on top' },
] as const;

export const opacity = [
    { name: 'disabled', value: 0.5, use: 'Disabled controls' },
    { name: 'muted', value: 0.6, use: 'De-emphasised media' },
    { name: 'hover-on-dark', value: 0.9, use: 'Hover on dark seats' },
] as const;

/* ---------------------------------------------------------------- motion */

export const durations = (Object.keys(durationMs) as Array<keyof typeof durationMs>).map((name) => ({
    name,
    ms: durationMs[name],
    className: `duration-${name.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}`,
}));

/** Literal class list so Tailwind generates every duration utility. */
export const durationClasses = [
    'duration-instant',
    'duration-micro',
    'duration-fast',
    'duration-base',
    'duration-moderate',
    'duration-slow',
    'duration-slower',
    'duration-max',
    'duration-enter',
    'duration-exit',
    'duration-exit-fast',
] as const;

export const easings = [
    {
        name: 'standard',
        className: 'ease-standard',
        value: easeCss.standard,
        use: 'Hover, colour, small changes',
    },
    {
        name: 'emphasized',
        className: 'ease-emphasized',
        value: easeCss.emphasized,
        use: 'Entrances (= out-quint)',
    },
    {
        name: 'reveal',
        className: 'ease-reveal',
        value: easeCss.reveal,
        use: 'Content over skeleton',
    },
    {
        name: 'reel',
        className: 'ease-reel',
        value: easeCss.reel,
        use: 'Digit reels, counters',
    },
    {
        name: 'out',
        className: 'ease-out',
        value: easeCss.out,
        use: 'Default ease-out',
    },
    { name: 'in', className: 'ease-in', value: easeCss.in, use: 'Exits only' },
    {
        name: 'in-out',
        className: 'ease-in-out',
        value: easeCss.inOut,
        use: 'On-screen movement',
    },
    {
        name: 'accelerate',
        className: 'ease-accelerate',
        value: easeCss.accelerate,
        use: 'Fast exits',
    },
    {
        name: 'overshoot',
        className: 'ease-overshoot',
        value: easeCss.overshoot,
        use: 'Marketing only',
    },
    {
        name: 'spring',
        className: 'ease-spring',
        value: springCss,
        use: 'Toggles, indicators',
    },
    {
        name: 'out-quad',
        className: 'ease-out-quad',
        value: easeCss.outQuad,
        use: 'Popover exit',
    },
    {
        name: 'out-cubic',
        className: 'ease-out-cubic',
        value: easeCss.outCubic,
        use: '',
    },
    {
        name: 'out-quart',
        className: 'ease-out-quart',
        value: easeCss.outQuart,
        use: '',
    },
    {
        name: 'out-quint',
        className: 'ease-out-quint',
        value: easeCss.outQuint,
        use: 'House entrance',
    },
    {
        name: 'out-expo',
        className: 'ease-out-expo',
        value: easeCss.outExpo,
        use: '',
    },
    {
        name: 'out-circ',
        className: 'ease-out-circ',
        value: easeCss.outCirc,
        use: '',
    },
    {
        name: 'in-out-quad',
        className: 'ease-in-out-quad',
        value: easeCss.inOutQuad,
        use: 'Gauge marks',
    },
    {
        name: 'in-out-cubic',
        className: 'ease-in-out-cubic',
        value: easeCss.inOutCubic,
        use: '',
    },
    {
        name: 'in-out-quart',
        className: 'ease-in-out-quart',
        value: easeCss.inOutQuart,
        use: 'Gauges and fills',
    },
    {
        name: 'in-out-quint',
        className: 'ease-in-out-quint',
        value: easeCss.inOutQuint,
        use: '',
    },
    {
        name: 'in-out-expo',
        className: 'ease-in-out-expo',
        value: easeCss.inOutExpo,
        use: '',
    },
    {
        name: 'in-out-circ',
        className: 'ease-in-out-circ',
        value: easeCss.inOutCirc,
        use: '',
    },
    {
        name: 'in-quad',
        className: 'ease-in-quad',
        value: easeCss.inQuad,
        use: '',
    },
    {
        name: 'in-cubic',
        className: 'ease-in-cubic',
        value: easeCss.inCubic,
        use: 'Dialog exit',
    },
    {
        name: 'in-quart',
        className: 'ease-in-quart',
        value: easeCss.inQuart,
        use: '',
    },
    {
        name: 'in-quint',
        className: 'ease-in-quint',
        value: easeCss.inQuint,
        use: '',
    },
    {
        name: 'in-expo',
        className: 'ease-in-expo',
        value: easeCss.inExpo,
        use: '',
    },
    {
        name: 'in-circ',
        className: 'ease-in-circ',
        value: easeCss.inCirc,
        use: '',
    },
] as const;

export type AnimationToken = {
    name: string;
    className: string;
    group: 'Entrance' | 'Overlay' | 'Disclosure' | 'Loading' | 'Data' | 'Ambient';
    use: string;
    loop?: boolean;
};

export const animations: Array<AnimationToken> = [
    {
        group: 'Entrance',
        name: 'fade',
        className: 'animate-fade',
        use: 'Large wrappers (no blur, no travel)',
    },
    {
        group: 'Entrance',
        name: 'fade-out',
        className: 'animate-fade-out',
        use: 'Generic exit',
    },
    {
        group: 'Entrance',
        name: 'rise',
        className: 'animate-rise',
        use: 'Page sections, toasts (16px)',
    },
    {
        group: 'Entrance',
        name: 'scale-in',
        className: 'animate-scale-in',
        use: 'Cards, small panels',
    },
    {
        group: 'Entrance',
        name: 'pop-in',
        className: 'animate-pop-in',
        use: 'Cells and dots appearing',
    },
    {
        group: 'Entrance',
        name: 'slide-up',
        className: 'animate-slide-up',
        use: 'Inline content (8px)',
    },
    {
        group: 'Entrance',
        name: 'screen-in',
        className: 'animate-screen-in',
        use: 'Swapped demo screens',
    },
    {
        group: 'Entrance',
        name: 'screen-out',
        className: 'animate-screen-out',
        use: 'Screen leaving',
    },
    {
        group: 'Entrance',
        name: 'reveal',
        className: 'animate-reveal',
        use: 'Content replacing a skeleton',
    },
    {
        group: 'Entrance',
        name: 'block-reveal',
        className: 'animate-block-reveal',
        use: 'Paragraphs and blocks arriving',
    },
    {
        group: 'Entrance',
        name: 'line-reveal',
        className: 'animate-line-reveal',
        use: 'Type a line on (set --n)',
    },
    {
        group: 'Entrance',
        name: 'stream-in',
        className: 'animate-stream-in',
        use: 'Streaming tokens',
    },
    {
        group: 'Entrance',
        name: 'chip-in',
        className: 'animate-chip-in',
        use: 'Chips and tags arriving',
    },
    {
        group: 'Entrance',
        name: 'mark-in',
        className: 'animate-mark-in',
        use: 'Status dot becoming a mark',
    },
    {
        group: 'Entrance',
        name: 'mark-pop',
        className: 'animate-mark-pop',
        use: 'Gauge end-mark settle',
    },
    {
        group: 'Overlay',
        name: 'dialog-in',
        className: 'animate-dialog-in',
        use: 'Dialog panel enter (340ms)',
    },
    {
        group: 'Overlay',
        name: 'dialog-out',
        className: 'animate-dialog-out',
        use: 'Dialog panel exit (240ms)',
    },
    {
        group: 'Overlay',
        name: 'popover-in',
        className: 'animate-popover-in',
        use: 'Menus, popovers (200ms)',
    },
    {
        group: 'Overlay',
        name: 'popover-out',
        className: 'animate-popover-out',
        use: 'Menus, popovers (120ms)',
    },
    {
        group: 'Overlay',
        name: 'tooltip-in',
        className: 'animate-tooltip-in',
        use: 'Tooltip enter',
    },
    {
        group: 'Overlay',
        name: 'tooltip-out',
        className: 'animate-tooltip-out',
        use: 'Tooltip exit',
    },
    {
        group: 'Disclosure',
        name: 'accordion-down',
        className: 'animate-accordion-down',
        use: 'Radix accordion / collapsible open',
    },
    {
        group: 'Disclosure',
        name: 'accordion-up',
        className: 'animate-accordion-up',
        use: 'Radix accordion / collapsible close',
    },
    {
        group: 'Disclosure',
        name: 'expand-rows',
        className: 'animate-expand-rows',
        use: 'Grid-row disclosure open',
    },
    {
        group: 'Disclosure',
        name: 'collapse-rows',
        className: 'animate-collapse-rows',
        use: 'Grid-row disclosure close',
    },
    {
        group: 'Loading',
        name: 'shimmer',
        className: 'animate-shimmer',
        use: 'Skeleton sweep',
        loop: true,
    },
    {
        group: 'Loading',
        name: 'shimmer-text',
        className: 'animate-shimmer-text',
        use: 'Working... labels',
        loop: true,
    },
    {
        group: 'Loading',
        name: 'pulse-ring',
        className: 'animate-pulse-ring',
        use: 'Live status dot',
        loop: true,
    },
    {
        group: 'Loading',
        name: 'caret-blink',
        className: 'animate-caret-blink',
        use: 'OTP and fake caret',
        loop: true,
    },
    {
        group: 'Loading',
        name: 'spin-slow',
        className: 'animate-spin-slow',
        use: 'Ambient spinners',
        loop: true,
    },
    {
        group: 'Data',
        name: 'bar-fill',
        className: 'animate-bar-fill',
        use: 'Usage bars',
    },
    {
        group: 'Data',
        name: 'arc-fill',
        className: 'animate-arc-fill',
        use: 'Gauge arcs (pathLength=1)',
    },
    {
        group: 'Data',
        name: 'reel-spin',
        className: 'animate-reel-spin',
        use: 'Digit reel columns',
    },
    {
        group: 'Ambient',
        name: 'drift',
        className: 'animate-drift',
        use: 'Background glows',
        loop: true,
    },
    {
        group: 'Ambient',
        name: 'marquee',
        className: 'animate-marquee',
        use: 'Logo and feature rows',
        loop: true,
    },
    {
        group: 'Ambient',
        name: 'sparkle',
        className: 'animate-sparkle',
        use: 'One-shot sparkle',
    },
    {
        group: 'Ambient',
        name: 'glint',
        className: 'animate-glint',
        use: 'Light sweep across a button',
        loop: true,
    },
    {
        group: 'Ambient',
        name: 'border-sheen',
        className: 'animate-border-sheen',
        use: 'Gradient border drift',
        loop: true,
    },
];

/** Every token group in one object, for consumers that want a single import. */
export const tokens = {
    colorScales,
    scaleSteps,
    scaleStepRoles,
    semanticColors,
    shadcnMap,
    accents,
    defaultAccent,
    typeRoles,
    fontFamilies,
    fontWeights,
    spacingScale,
    controlSizes,
    rowSizes,
    iconSizes,
    containers,
    breakpoints,
    radii,
    radiusAliases,
    borderWidths,
    shadows,
    insetShadows,
    zIndex,
    opacity,
    durations,
    easings,
    animations,
} as const;

/* ------------------------------------------------------------- helpers */

/** Reads a CSS custom property from :root (or an element) as the browser resolved it. */
export function readVar(name: string, el: Element = document.documentElement): string {
    return getComputedStyle(el).getPropertyValue(name).trim();
}

/** Resolves any CSS colour (var(), color-mix(), oklab) to sRGB [r, g, b, a] via a canvas. */
export function resolveColor(css: string): [number, number, number, number] {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return [0, 0, 0, 1];
    const probe = document.createElement('div');
    probe.style.color = css;
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    ctx.canvas.width = ctx.canvas.height = 1;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
}

function luminance([r, g, b]: [number, number, number, number]) {
    const lin = (v: number) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Composites `fg` (which may be translucent) over an opaque `bg`. */
function over(
    fg: [number, number, number, number],
    bg: [number, number, number, number],
): [number, number, number, number] {
    const a = fg[3];
    return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
}

/** WCAG contrast ratio between two CSS colours; translucent foregrounds are composited first. */
export function contrastRatio(fg: string, bg: string): number {
    const b = resolveColor(bg);
    const f = over(resolveColor(fg), b);
    const [hi = 0, lo = 0] = [luminance(f), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

/** `#rrggbb` (or `rgb(… / a)` when translucent) for display. */
export function toHex(css: string): string {
    const [r, g, b, a] = resolveColor(css);
    const hex = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
    return a < 1 ? `${hex} / ${Math.round(a * 100)}%` : hex;
}
