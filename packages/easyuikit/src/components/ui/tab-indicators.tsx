'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';

/**
 * Selector for the tab the indicators rest on: a Radix trigger, the active link, or a chosen
 * segment.
 */
const ACTIVE =
    '[data-state="active"][role="tab"], [data-state="active"][data-slot="link-tab"], [data-slot="segmented-control-item"][data-state="on"]';
/**
 * How an indicator follows its tab: `bar` along the foot of the row, `plate` centred on the
 * tab's vertical middle, `box` covering the tab exactly.
 */
type IndicatorMode = 'bar' | 'plate' | 'box';

/** Moves an indicator onto `tab`. The plate is centred, so it keeps its -50% offset. */
function moveTo(indicator: HTMLElement, tab: HTMLElement, mode: IndicatorMode) {
    indicator.style.width = `${tab.offsetWidth}px`;
    if (mode === 'box') {
        indicator.style.height = `${tab.offsetHeight}px`;
        indicator.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
    } else {
        indicator.style.transform =
            mode === 'plate' ? `translate(${tab.offsetLeft}px, -50%)` : `translateX(${tab.offsetLeft}px)`;
    }
    indicator.style.opacity = '1';
}

/**
 * Scrolls a row sideways just enough to show all of `tab`, plus a little room past it so the
 * next tab peeks in. Smooth unless `instant` or the viewer prefers reduced motion.
 */
function revealTab(row: HTMLElement, tab: HTMLElement, instant: boolean) {
    if (row.scrollWidth <= row.clientWidth) return;
    const room = 24;
    const start = tab.offsetLeft - room;
    const end = tab.offsetLeft + tab.offsetWidth + room - row.clientWidth;
    const left = start < row.scrollLeft ? start : end > row.scrollLeft ? end : null;
    if (left === null) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({
        left: Math.max(0, left),
        behavior: instant || reduced ? 'auto' : 'smooth',
    });
}

/**
 * Keeps each indicator on the active tab in `list`, so they slide together when the selection
 * moves, left or right, and scrolls a row that overflows to show the active tab. Re-measures
 * when the active tab changes, tabs come or go, or the row resizes.
 * Transitions switch on only after the first placement, so nothing slides in from the left
 * edge on load. `list` must be the tabs' offset parent (`relative`).
 */
function useTabIndicators(
    list: React.RefObject<HTMLElement | null>,
    indicators: ReadonlyArray<{
        ref: React.RefObject<HTMLElement | null>;
        mode: IndicatorMode;
    }>,
    /** Re-attach when this changes, e.g. when the row switches variant. */
    key?: unknown,
) {
    const latest = React.useRef(indicators);
    latest.current = indicators;

    React.useLayoutEffect(() => {
        const row = list.current;
        if (!row) return;
        const parts = latest.current
            .map(({ ref, mode }) => ({ el: ref.current, mode }))
            .filter((part): part is { el: HTMLElement; mode: IndicatorMode } => part.el !== null);
        if (parts.length === 0) return;

        let placed = false;
        let shown: HTMLElement | null = null;
        const place = () => {
            const active = row.querySelector<HTMLElement>(ACTIVE);
            for (const { el, mode } of parts) {
                if (placed) el.setAttribute('data-ready', '');
                if (active) moveTo(el, active, mode);
                else el.style.opacity = '0';
            }
            if (active && active !== shown) revealTab(row, active, !placed);
            shown = active;
            placed = true;
        };

        place();
        const resize = new ResizeObserver(place);
        const mutations = new MutationObserver((records) => {
            for (const { addedNodes } of records)
                for (const node of addedNodes) if (node instanceof Element) resize.observe(node);
            place();
        });
        mutations.observe(row, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['data-state', 'aria-current'],
        });
        resize.observe(row);
        for (const child of row.children) resize.observe(child);
        return () => {
            mutations.disconnect();
            resize.disconnect();
        };
    }, [list, key]);
}

/** The bar under the active tab: 2px, sliding over `--duration-enter`. Same on every variant. */
function TabBar({ ref }: { ref: React.Ref<HTMLSpanElement> }) {
    return (
        <span
            ref={ref}
            aria-hidden
            data-slot="tab-bar"
            className="pointer-events-none absolute bottom-0 left-0 z-raised h-0.5 rounded-t-full bg-ink opacity-0 data-ready:transition-[transform,width] data-ready:duration-enter data-ready:ease-emphasized motion-reduce:transition-none"
        />
    );
}

/** The grey plate behind the active tab, clear of the bar. Slides with the bar. */
function TabPlate({ ref }: { ref: React.Ref<HTMLSpanElement> }) {
    return (
        <span
            ref={ref}
            aria-hidden
            data-slot="tab-plate"
            className="pointer-events-none absolute top-1/2 left-0 h-6.5 rounded-control bg-hover opacity-0 data-ready:transition-[transform,width] data-ready:duration-enter data-ready:ease-emphasized motion-reduce:transition-none"
        />
    );
}

/** The raised surface behind the active pill tab. Slides like the plate. */
function TabPill({ ref }: { ref: React.Ref<HTMLSpanElement> }) {
    return (
        <span
            ref={ref}
            aria-hidden
            data-slot="tab-pill"
            className="pointer-events-none absolute top-0 left-0 rounded-sm bg-surface opacity-0 shadow-xs data-ready:transition-[transform,width,height] data-ready:duration-enter data-ready:ease-emphasized motion-reduce:transition-none"
        />
    );
}

/** Classes for a plate row (put on the element whose ref goes to the hook). */
const plateRowClass =
    'relative flex h-12 w-full max-w-full scroll-fade-x items-center gap-1 overflow-x-auto shadow-[inset_0_-1px_0_0_var(--color-line)] [scrollbar-width:none]';

/**
 * Classes for a tab in a plate row. Text colours come from the tab's own styles. The focus
 * ring is drawn plate-sized, centred on the tab, so the 48px tab never shows a tall box.
 */
const plateTabClass =
    'relative z-raised h-full rounded-none px-2.5 before:pointer-events-none before:absolute before:inset-x-0 before:top-1/2 before:h-6.5 before:-translate-y-1/2 before:rounded-control focus-visible:shadow-none focus-visible:before:shadow-focus';

type TabRowVariant = 'pill' | 'line' | 'plate';

/**
 * Indicator refs and elements for a tab row. Render `before` ahead of the tabs and `after`
 * behind them, and put `list` on the row. `pill` slides a raised surface; `line` slides the
 * bar; `plate` slides the plate and the bar together.
 */
function useTabRow(variant: TabRowVariant, enabled = true) {
    const list = React.useRef<HTMLElement>(null);
    const bar = React.useRef<HTMLSpanElement>(null);
    const plate = React.useRef<HTMLSpanElement>(null);
    const pill = React.useRef<HTMLSpanElement>(null);
    useTabIndicators(
        list,
        [
            { ref: bar, mode: 'bar' },
            { ref: plate, mode: 'plate' },
            { ref: pill, mode: 'box' },
        ],
        `${variant}:${enabled}`,
    );
    if (!enabled) return { list, before: null, after: null };
    return {
        list,
        before: variant === 'plate' ? <TabPlate ref={plate} /> : variant === 'pill' ? <TabPill ref={pill} /> : null,
        after: variant === 'pill' ? null : <TabBar ref={bar} />,
    };
}

/** A count after a tab label, e.g. the number of open tasks. */
function TabCount({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="tab-count"
            className={cn(
                'inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-muted px-1 text-caption font-medium text-ink-2 tabular-nums',
                className,
            )}
            {...props}
        />
    );
}

export { TabBar, TabCount, TabPill, TabPlate, plateRowClass, plateTabClass, useTabIndicators, useTabRow };
export type { IndicatorMode, TabRowVariant };

export type TabBarProps = React.ComponentProps<typeof TabBar>;
export type TabCountProps = React.ComponentProps<typeof TabCount>;
export type TabPillProps = React.ComponentProps<typeof TabPill>;
export type TabPlateProps = React.ComponentProps<typeof TabPlate>;
