/**
 * Motion tokens for JS-driven animation (Web Animations API, framer-motion, react-spring, etc.).
 *
 * Mirrors `src/styles/motion.css`. Change both in the same commit. No runtime dependencies: the
 * shapes below are plain objects that framer-motion accepts as-is (seconds for `duration`,
 * cubic-bezier arrays for `ease`), and `css()` / `ms` helpers cover the WAAPI and CSS cases.
 */

/** Durations in milliseconds. */
export const durationMs = {
    instant: 75,
    micro: 100,
    fast: 150,
    base: 200,
    moderate: 300,
    slow: 400,
    slower: 700,
    max: 1000,
    /** Content-reveal and tab-indicator moves. */
    enter: 340,
    /** Content exit. */
    exit: 240,
    /** Popover and menu exit. */
    exitFast: 120,
    /** Dialog, sheet and drawer entrance. Must equal `--duration-overlay-in`. */
    overlayIn: 200,
    /** Dialog, sheet and drawer exit. Must equal `--duration-overlay-out`. */
    overlayOut: 140,
    /** Popover and menu entrance. Must equal `--animate-popover-in`. */
    popoverIn: 140,
    /** Popover and menu exit. Must equal `--animate-popover-out`. */
    popoverOut: 90,
} as const;

export type DurationName = keyof typeof durationMs;

/** Durations in seconds, the unit framer-motion expects. */
export const duration = Object.fromEntries(Object.entries(durationMs).map(([k, v]) => [k, v / 1000])) as Readonly<
    Record<DurationName, number>
>;

export type CubicBezier = readonly [number, number, number, number];

/** Easing curves as cubic-bezier control points. */
export const ease = {
    /** Hover, colour and small state changes. */
    standard: [0.25, 0.46, 0.45, 0.94],
    /** The house entrance curve: overlays, panels, content. */
    emphasized: [0.23, 1, 0.32, 1],
    /** Content arriving over a skeleton; rolling digits. */
    reveal: [0.22, 1, 0.36, 1],
    /** Digit reels and counters. */
    reel: [0.16, 1, 0.3, 1],
    /** Marketing only. */
    overshoot: [0.35, 1.55, 0.65, 1],
    /** Exits that should leave quickly. */
    accelerate: [0.4, 0, 1, 1],
    out: [0.23, 1, 0.32, 1],
    in: [0.55, 0.055, 0.675, 0.19],
    inOut: [0.4, 0, 0.2, 1],
    outQuad: [0.25, 0.46, 0.45, 0.94],
    outCubic: [0.215, 0.61, 0.355, 1],
    outQuart: [0.165, 0.84, 0.44, 1],
    outQuint: [0.23, 1, 0.32, 1],
    outExpo: [0.19, 1, 0.22, 1],
    outCirc: [0.075, 0.82, 0.165, 1],
    inOutQuad: [0.455, 0.03, 0.515, 0.955],
    inOutCubic: [0.645, 0.045, 0.355, 1],
    inOutQuart: [0.77, 0, 0.175, 1],
    inOutQuint: [0.86, 0, 0.07, 1],
    inOutExpo: [1, 0, 0, 1],
    inOutCirc: [0.785, 0.135, 0.15, 0.86],
    inQuad: [0.55, 0.085, 0.68, 0.53],
    inCubic: [0.55, 0.055, 0.675, 0.19],
    inQuart: [0.895, 0.03, 0.685, 0.22],
    inQuint: [0.755, 0.05, 0.855, 0.06],
    inExpo: [0.95, 0.05, 0.795, 0.035],
    inCirc: [0.6, 0.04, 0.98, 0.335],
} as const satisfies Record<string, CubicBezier>;

export type EaseName = keyof typeof ease;

/** `cubic-bezier(...)` string for an easing, for CSS-in-JS and the Web Animations API. */
export function css(name: EaseName): string {
    return `cubic-bezier(${ease[name].join(', ')})`;
}

/** CSS strings for every easing, keyed like `ease`. */
export const easeCss = Object.fromEntries((Object.keys(ease) as Array<EaseName>).map((k) => [k, css(k)])) as Readonly<
    Record<EaseName, string>
>;

/** Mirrors `--ease-spring` (stiffness 400, damping 30, mass 1). */
export const springCss =
    'linear(0, 0.0969 5%, 0.2982 10%, 0.5143 15%, 0.7 20%, 0.8394 25%, 0.9329 30%, 0.9886 35%, 1.0169 40%, 1.0274 45%, 1.0276 50%, 1.0229 55%, 1.0168 60%, 1.011 65%, 1.0064 70%, 1.0031 75%, 1.001 80%, 1)';

type DurationSpring = {
    readonly type: 'spring';
    readonly duration?: number;
    readonly visualDuration?: number;
    readonly bounce: number;
};
type PhysicsSpring = {
    readonly type: 'spring';
    readonly stiffness: number;
    readonly damping: number;
    readonly mass?: number;
};

/**
 * Spring presets. Duration-based springs (`duration` / `visualDuration` + `bounce`) are the
 * default; physics springs (`stiffness` / `damping` / `mass`) are kept for indicators and
 * cards that must feel physical.
 */
export const spring = {
    /** General UI: no overshoot. */
    default: { type: 'spring', duration: 0.3, bounce: 0 },
    /** Tiny elements, instant feedback. */
    snappy: { type: 'spring', duration: 0.15, bounce: 0 },
    /** Larger panels. */
    gentle: { type: 'spring', duration: 0.4, bounce: 0.1 },
    /** Playful, sparingly. */
    bouncy: { type: 'spring', duration: 0.2, bounce: 0.25 },
    /** Pill and chip morphs. */
    pill: { type: 'spring', duration: 0.2, bounce: 0.15 },
    /** List and step reflow (`layout`). */
    layout: { type: 'spring', visualDuration: 0.42, bounce: 0 },
    /** Row and step entrance. */
    enter: { type: 'spring', visualDuration: 0.34, bounce: 0.18 },
    /** Disclosure chevrons. */
    chevron: { type: 'spring', visualDuration: 0.28, bounce: 0.34 },
    /** Details / disclosure height. */
    expand: { type: 'spring', visualDuration: 0.38, bounce: 0 },
    /** Tab and segmented indicators sliding under `layoutId`. */
    tab: { type: 'spring', duration: 0.4, bounce: 0.2 },
    /** Segmented controls, billing toggles. */
    toggle: { type: 'spring', stiffness: 500, damping: 30 },
    /** Cards lifting in, marketing demos. */
    card: { type: 'spring', stiffness: 380, damping: 32, mass: 0.8 },
    /** Card height changes. */
    cardExpand: { type: 'spring', stiffness: 280, damping: 28, mass: 0.9 },
    /** Chat bubbles. */
    bubble: { type: 'spring', stiffness: 380, damping: 28, mass: 0.7 },
    /** Small elements settling. */
    settle: { type: 'spring', stiffness: 400, damping: 30 },
    /** Soft list items. */
    soft: { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 },
    /** 3D flips. */
    flip: { type: 'spring', stiffness: 170, damping: 22, mass: 0.9 },
    /** Celebration only (success screens). */
    celebrate: { type: 'spring', stiffness: 500, damping: 15 },
} as const satisfies Record<string, DurationSpring | PhysicsSpring>;

export type SpringName = keyof typeof spring;

/** Stagger steps in seconds, and in ms for CSS (`--stagger`). */
export const stagger = { fast: 0.03, normal: 0.05, slow: 0.08 } as const;
export const staggerMs = {
    fast: 30,
    normal: 40,
    slow: 80,
    char: 25,
    column: 90,
} as const;

/** Content-over-skeleton reveal. Must equal `--animate-reveal` / `--animate-block-reveal`. */
export const reveal = {
    duration: durationMs.enter / 1000,
    blurPx: 4,
    risePx: 8,
    ease: ease.reveal,
} as const;

/** After any blur-in, swap the filter to `none`: even blur(0) keeps a compositing layer. */
export const blurSettled = {
    filter: 'blur(0px)',
    transitionEnd: { filter: 'none' },
} as const;

/** Scale applied on :active to button-shaped controls. */
export const pressScale = 0.97;

/** Tooltip timing. */
export const tooltip = {
    delayMs: 300,
    skipDelayMs: 0,
    sideOffset: 6,
    viewportInset: 6,
} as const;

/** Digit reel (number ticker) timing. */
export const reel = {
    spins: 3,
    durationMs: 1400,
    tickMs: 240,
    columnStaggerMs: 90,
    blurPx: 3,
} as const;

type Preset = {
    readonly initial: Record<string, number | string>;
    readonly animate: Record<string, unknown>;
    readonly exit: Record<string, number | string>;
    readonly transition: Record<string, unknown>;
};

const t = (d: DurationName, e: EaseName = 'outQuint') => ({
    duration: duration[d],
    ease: ease[e],
});

/** Enter / exit presets. `exit` mirrors `initial` unless a surface needs a faster exit. */
export const presets = {
    fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: t('fast'),
    },
    fadeScale: {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
        transition: t('fast'),
    },
    slideUp: {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 8 },
        transition: t('fast'),
    },
    slideDown: {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: t('fast'),
    },
    slideLeft: {
        initial: { opacity: 0, x: 16 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 16 },
        transition: t('fast'),
    },
    slideRight: {
        initial: { opacity: 0, x: -16 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -16 },
        transition: t('fast'),
    },
    dialog: {
        initial: { opacity: 0, filter: 'blur(3px)' },
        animate: { opacity: 1, ...blurSettled, transition: t('overlayIn') },
        exit: { opacity: 0, filter: 'blur(2px)' },
        transition: t('overlayOut', 'inCubic'),
    },
    overlay: {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: t('overlayIn') },
        exit: { opacity: 0 },
        transition: t('overlayOut', 'inCubic'),
    },
    popover: {
        initial: { opacity: 0, scale: 0.97, y: -2, filter: 'blur(2px)' },
        animate: {
            opacity: 1,
            scale: 1,
            y: 0,
            ...blurSettled,
            transition: t('popoverIn'),
        },
        exit: { opacity: 0, scale: 0.98, y: -2, filter: 'blur(2px)' },
        transition: t('popoverOut', 'outQuad'),
    },
    tooltip: {
        initial: { opacity: 0, scale: 0.95, y: -4 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95, y: -4 },
        transition: t('base'),
    },
    sheetRight: {
        initial: { opacity: 0, x: '100%' },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: '100%' },
        transition: t('moderate'),
    },
    sheetLeft: {
        initial: { opacity: 0, x: '-100%' },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: '-100%' },
        transition: t('moderate'),
    },
    reveal: {
        initial: {
            opacity: 0,
            y: reveal.risePx,
            filter: `blur(${reveal.blurPx}px)`,
        },
        animate: { opacity: 1, y: 0, ...blurSettled },
        exit: { opacity: 0, filter: `blur(${reveal.blurPx}px)` },
        transition: { duration: reveal.duration, ease: reveal.ease },
    },
    tagIn: {
        initial: { opacity: 0, x: 12, filter: 'blur(2px)' },
        animate: { opacity: 1, x: 0, ...blurSettled },
        exit: { opacity: 0, x: 12, filter: 'blur(2px)' },
        transition: t('slow'),
    },
} as const satisfies Record<string, Preset>;

export type PresetName = keyof typeof presets;

/** Dropdown preset offset toward the trigger for a given side. */
export function dropdownPreset(side: 'top' | 'bottom' | 'left' | 'right') {
    const axis = side === 'top' || side === 'bottom' ? 'y' : 'x';
    const offset = side === 'top' || side === 'left' ? 4 : -4;
    return {
        initial: { opacity: 0, scale: 0.95, [axis]: offset },
        animate: { opacity: 1, scale: 1, [axis]: 0 },
        exit: { opacity: 0, scale: 0.95, [axis]: offset },
        transition: t('fast'),
    } as const;
}

/** True when the person asked for reduced motion. Safe on the server. */
export function prefersReducedMotion(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reduced-motion version of a preset: keep the opacity fade, drop transform and blur.
 */
export function reduced<P extends Preset>(preset: P): Preset {
    const strip = (o: Record<string, unknown>) =>
        Object.fromEntries(Object.entries(o).filter(([k]) => k === 'opacity' || k === 'transition'));
    return {
        initial: strip(preset.initial) as Record<string, number | string>,
        animate: strip(preset.animate),
        exit: strip(preset.exit) as Record<string, number | string>,
        transition: { duration: duration.fast, ease: ease.standard },
    };
}

export const motion = {
    durationMs,
    duration,
    ease,
    easeCss,
    springCss,
    spring,
    stagger,
    staggerMs,
    reveal,
    blurSettled,
    pressScale,
    tooltip,
    reel,
    presets,
    dropdownPreset,
    reduced,
    prefersReducedMotion,
} as const;
