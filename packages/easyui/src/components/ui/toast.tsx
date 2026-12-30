'use client';

import * as React from 'react';
import {
    CircleAlertIcon,
    CircleCheckIcon,
    ClipboardCheckIcon,
    ClockFadingIcon,
    InfoIcon,
    TriangleAlertIcon,
    XIcon,
} from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { toast, useToast } from '../../hooks/use-toast.js';
import type { ToastAction, ToastItem, ToastTone } from '../../hooks/use-toast.js';

const toneIcon: Record<Exclude<ToastTone, 'default'>, { icon: typeof InfoIcon; className: string }> = {
    success: { icon: CircleCheckIcon, className: 'text-success' },
    error: { icon: CircleAlertIcon, className: 'text-danger' },
    warning: { icon: TriangleAlertIcon, className: 'text-warning' },
    info: { icon: InfoIcon, className: 'text-info' },
    copied: { icon: ClipboardCheckIcon, className: 'text-ink-2' },
    processing: { icon: ClockFadingIcon, className: 'text-ink-3' },
};

type ToastProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    tone?: ToastTone;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: ToastAction;
    /** Shows the close button and is called when it is pressed. */
    onClose?: () => void;
};

/**
 * The toast surface on its own: glyph, title, optional description, action and close. The
 * {@link Toaster} renders these for you; use it directly only for static previews.
 */
function Toast({ className, tone = 'default', title, description, action, onClose, ...props }: ToastProps) {
    const mark = tone === 'default' ? null : toneIcon[tone];
    const Icon = mark?.icon;

    return (
        <div
            data-slot="toast"
            data-tone={tone}
            className={cn(
                'flex w-full items-start gap-2.5 rounded-panel bg-surface-raised p-3 text-body shadow-toast corner-surface',
                className,
            )}
            {...props}
        >
            {Icon ? (
                <span
                    data-slot="toast-icon"
                    aria-hidden="true"
                    className={cn('grid h-5 shrink-0 place-items-center', mark.className)}
                >
                    <Icon className="size-4" strokeWidth={1.75} />
                </span>
            ) : null}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p
                    data-slot="toast-title"
                    className={cn(
                        'font-medium text-pretty text-ink',
                        tone === 'processing' && 'animate-shimmer-text shimmer-text',
                    )}
                >
                    {title}
                </p>
                {description ? (
                    <div data-slot="toast-description" className="text-description text-ink-2">
                        {description}
                    </div>
                ) : null}
            </div>
            {action ? (
                <Button
                    data-slot="toast-action"
                    size="xs"
                    variant="secondary"
                    className="shrink-0"
                    onClick={action.onClick}
                >
                    {action.label}
                </Button>
            ) : null}
            {onClose ? (
                <button
                    type="button"
                    data-slot="toast-close"
                    aria-label="Dismiss notification"
                    onClick={onClose}
                    className="relative touch-target -my-0.5 -mr-0.5 grid size-6 pointer-coarse:before:-inset-x-2.5 shrink-0 place-items-center rounded-full text-ink-4 transition-colors duration-fast outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus"
                >
                    <XIcon className="size-3.5" strokeWidth={1.75} />
                </button>
            ) : null}
        </div>
    );
}

/** Gap between toasts when the stack is expanded, in px. */
const GAP = 8;
/** How far each toast behind the front one peeks out when collapsed, in px. */
const PEEK = 10;
/** Swipe distance past which a toast is dismissed, in px. */
const SWIPE_THRESHOLD = 64;

type StackedToastProps = {
    item: ToastItem;
    index: number;
    offset: number;
    expanded: boolean;
    paused: boolean;
    frontHeight: number;
    visibleToasts: number;
    onHeight: (id: string, height: number | null) => void;
};

function StackedToast({
    item,
    index,
    offset,
    expanded,
    paused,
    frontHeight,
    visibleToasts,
    onHeight,
}: StackedToastProps) {
    const innerRef = React.useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = React.useState(false);
    const [swipe, setSwipe] = React.useState<{
        start: number;
        dx: number;
    } | null>(null);
    const [swipedOut, setSwipedOut] = React.useState(false);
    const remaining = React.useRef(item.duration);
    const lastPosition = React.useRef({ offset, index });
    const { id, open, duration, version } = item;

    if (open) lastPosition.current = { offset, index };
    const pos = open ? { offset, index } : lastPosition.current;
    const behind = !expanded && pos.index > 0;
    const behindRef = React.useRef(behind);
    behindRef.current = behind;

    React.useEffect(() => {
        const frame = requestAnimationFrame(() => setMounted(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    React.useLayoutEffect(() => {
        const node = innerRef.current;
        if (!node) return;
        // Behind toasts are clipped to the front one's height; keep their natural height on record.
        const measure = () => {
            if (!behindRef.current) onHeight(id, node.getBoundingClientRect().height);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => {
            observer.disconnect();
            onHeight(id, null);
        };
    }, [id, onHeight]);

    // Reset the clock whenever the toast is updated in place.
    React.useEffect(() => {
        remaining.current = duration;
    }, [version, duration]);

    React.useEffect(() => {
        if (!open || paused || !Number.isFinite(duration)) return;
        const started = Date.now();
        const timer = setTimeout(() => toast.dismiss(id), Math.max(0, remaining.current));
        return () => {
            clearTimeout(timer);
            remaining.current -= Date.now() - started;
        };
    }, [open, paused, duration, version, id]);

    const hidden = pos.index >= visibleToasts;

    let transform: string;
    if (!mounted) {
        transform = 'translateY(100%)';
    } else if (expanded) {
        transform = `translateY(${-pos.offset}px)`;
    } else {
        transform = `translateY(${-pos.index * PEEK}px) scale(${1 - pos.index * 0.05})`;
    }
    if (swipedOut) transform += ' translateX(110%)';
    else if (swipe) transform += ` translateX(${swipe.dx}px)`;
    if (!open && !swipedOut) transform += ' scale(0.96)';

    return (
        <li
            data-slot="toaster-item"
            data-index={pos.index}
            data-open={open || undefined}
            data-behind={behind || undefined}
            aria-hidden={hidden || undefined}
            inert={hidden || !open}
            tabIndex={-1}
            onKeyDown={(event) => {
                if (event.key === 'Escape') toast.dismiss(id);
            }}
            onPointerDown={(event) => {
                if (event.button !== 0 || (event.target as HTMLElement).closest('button')) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                setSwipe({ start: event.clientX, dx: 0 });
            }}
            onPointerMove={(event) => {
                if (!swipe) return;
                const dx = event.clientX - swipe.start;
                setSwipe({ start: swipe.start, dx: dx > 0 ? dx : dx / 4 });
            }}
            onPointerUp={() => {
                if (!swipe) return;
                if (swipe.dx > SWIPE_THRESHOLD) {
                    setSwipedOut(true);
                    toast.dismiss(id);
                }
                setSwipe(null);
            }}
            onPointerCancel={() => setSwipe(null)}
            className={cn(
                'absolute right-0 bottom-0 left-0 origin-bottom touch-pan-y outline-none select-none',
                'transition-[transform,opacity,height] duration-enter ease-emphasized motion-reduce:transition-opacity',
                !open && 'pointer-events-none duration-exit ease-in',
                swipe && 'transition-none',
            )}
            style={{
                zIndex: visibleToasts + 1 - pos.index,
                transform,
                opacity: !mounted || !open || hidden ? 0 : 1,
                height: behind && frontHeight ? frontHeight : undefined,
                overflow: behind ? 'hidden' : undefined,
            }}
        >
            <div ref={innerRef} className={cn(behind && 'h-full')}>
                <Toast
                    // A failure interrupts what is being read out.
                    role={item.tone === 'error' ? 'alert' : undefined}
                    tone={item.tone}
                    title={item.title}
                    description={item.description}
                    action={
                        item.action
                            ? {
                                  label: item.action.label,
                                  onClick: () => {
                                      item.action?.onClick();
                                      toast.dismiss(id);
                                  },
                              }
                            : undefined
                    }
                    onClose={() => toast.dismiss(id)}
                    className={cn('*:transition-opacity *:duration-fast', behind && 'h-full *:opacity-0')}
                />
            </div>
        </li>
    );
}

type ToasterProps = Omit<React.ComponentProps<'section'>, 'children'> & {
    /** How many toasts show in the collapsed stack. Default 3. */
    visibleToasts?: number;
    /** Accessible name for the region. Default "Notifications". */
    label?: string;
};

/**
 * Renders the toast queue: a stack in the bottom-right corner that fans out on hover or focus.
 * Hovering pauses every timer, a toast can be swiped right or closed with Escape, and motion
 * collapses to fades under reduced motion. A bar at the bottom of the page raises the stack by
 * setting `--toast-inset-bottom` to its height on the root element, and a box in the same corner
 * `--toast-inset-box`. Mount it once near the root, then call `toast()`.
 */
function Toaster({ className, visibleToasts = 3, label = 'Notifications', ...props }: ToasterProps) {
    const { toasts } = useToast();
    const [hovered, setHovered] = React.useState(false);
    const [focused, setFocused] = React.useState(false);
    const [pageHidden, setPageHidden] = React.useState(false);
    const [heights, setHeights] = React.useState<Record<string, number>>({});

    React.useEffect(() => {
        const onChange = () => setPageHidden(document.visibilityState === 'hidden');
        document.addEventListener('visibilitychange', onChange);
        return () => document.removeEventListener('visibilitychange', onChange);
    }, []);

    const onHeight = React.useCallback((id: string, height: number | null) => {
        setHeights((prev) => {
            if (height === null) {
                if (!(id in prev)) return prev;
                return Object.fromEntries(Object.entries(prev).filter(([key]) => key !== id));
            }
            return prev[id] === height ? prev : { ...prev, [id]: height };
        });
    }, []);

    const live = toasts.filter((t) => t.open);
    const ordered = [...toasts].reverse();
    const liveOrdered = [...live].reverse();
    const expanded = (hovered || focused) && live.length > 0;
    const paused = expanded || pageHidden;

    React.useEffect(() => {
        if (toasts.length === 0) {
            setHovered(false);
            setFocused(false);
        }
    }, [toasts.length]);

    const offsets: Record<string, { index: number; offset: number }> = {};
    let running = 0;
    liveOrdered.forEach((t, index) => {
        offsets[t.id] = { index, offset: running };
        running += (heights[t.id] ?? 0) + GAP;
    });

    const front = liveOrdered[0];
    const frontHeight = front ? (heights[front.id] ?? 0) : 0;
    const shown = Math.min(liveOrdered.length, visibleToasts);
    const stackHeight = expanded
        ? liveOrdered.slice(0, visibleToasts).reduce((sum, t, i) => sum + (heights[t.id] ?? 0) + (i > 0 ? GAP : 0), 0)
        : frontHeight + Math.max(0, shown - 1) * PEEK;

    return (
        <section
            data-slot="toaster"
            aria-label={label}
            aria-live="polite"
            aria-relevant="additions text"
            aria-atomic="false"
            className={cn('pointer-events-none', className)}
            {...props}
        >
            {toasts.length > 0 ? (
                <ol
                    data-slot="toaster-list"
                    data-expanded={expanded || undefined}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={() => setFocused(true)}
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            setFocused(false);
                        }
                    }}
                    className="pointer-events-auto fixed right-4 bottom-[calc(var(--toast-inset-bottom)+var(--toast-inset-box)+max(1rem,env(safe-area-inset-bottom)))] left-4 z-(--z-toast) m-0 list-none p-0 transition-[height] duration-enter ease-emphasized sm:left-auto sm:w-90"
                    style={{ height: stackHeight }}
                >
                    {ordered.map((item) => {
                        const pos = offsets[item.id] ?? { index: 0, offset: 0 };
                        return (
                            <StackedToast
                                key={item.id}
                                item={item}
                                index={pos.index}
                                offset={pos.offset}
                                expanded={expanded}
                                paused={paused}
                                frontHeight={frontHeight}
                                visibleToasts={visibleToasts}
                                onHeight={onHeight}
                            />
                        );
                    })}
                </ol>
            ) : null}
        </section>
    );
}

export { Toast, Toaster };
export type { ToastProps, ToasterProps };
