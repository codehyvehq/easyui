'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { buttonVariants } from '../ui/button.js';
import { RowActionsMenu, RowContextMenu } from './row-with-menu.js';
import type { RowMenuItem } from './row-with-menu.js';

/**
 * A service's mark: its icon on a rounded tile. Without a class it is a bordered surface tile,
 * for full-colour logos; pass a fill (`bg-sky-9 text-white`) for a single-colour icon.
 */
function ConnectorMark({ className, size = 'md', ...props }: React.ComponentProps<'span'> & { size?: 'md' | 'lg' }) {
    return (
        <span
            data-slot="connector-mark"
            data-size={size}
            aria-hidden
            className={cn(
                'grid flex-none place-items-center rounded-lg border border-line bg-surface',
                size === 'lg'
                    ? "size-14 [&_svg:not([class*='size-'])]:size-6"
                    : "size-9 [&_svg:not([class*='size-'])]:size-4.5",
                className,
            )}
            {...props}
        />
    );
}

type ConnectorCardProps = Omit<React.ComponentProps<'div'>, 'title' | 'onClick'> & {
    /** The service's {@link ConnectorMark}. */
    mark: React.ReactNode;
    /** The service's name. */
    title: string;
    /** One quiet line under the name: how it connects, or the account it is connected to. */
    subtitle?: React.ReactNode;
    /** What it does, clamped to two lines. */
    description?: React.ReactNode;
    /**
     * Its state once set up, e.g. a "Connected" badge. With a status the card shows it and the
     * menu; without one it shows the connect label.
     */
    status?: React.ReactNode;
    /** The call to action while not set up. Defaults to "Connect". */
    connectLabel?: string;
    /** The ⋯ and right-click menu, shown once set up. */
    menuItems?: ReadonlyArray<RowMenuItem>;
    /** Opens the service, usually in a side drawer. The whole card is the control. */
    onOpen: () => void;
    /** At the foot, what is true of it now, such as "Last sent 4 minutes ago" or "3 events today". */
    activity?: React.ReactNode;
    /** A row at the foot, e.g. badges for what it is used for. */
    footer?: React.ReactNode;
};

/**
 * One service on an integrations or connectors page: its mark, name, subtitle and what it does,
 * with Connect until it is set up and then its status and a menu. The whole card opens it. Lay
 * cards out in a `grid gap-3 sm:grid-cols-2`.
 */
function ConnectorCard({
    mark,
    title,
    subtitle,
    description,
    status,
    connectLabel = 'Connect',
    menuItems = [],
    onOpen,
    activity,
    footer,
    className,
    ...props
}: ConnectorCardProps) {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const items = status ? menuItems : [];

    return (
        <RowContextMenu items={items} onOpenChange={setMenuOpen}>
            <div
                data-slot="connector-card"
                role="button"
                tabIndex={0}
                aria-label={title}
                onClick={onOpen}
                onKeyDown={(event) => {
                    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
                        event.preventDefault();
                        onOpen();
                    }
                }}
                className={cn(
                    'group/card flex cursor-pointer flex-col gap-2.5 rounded-card border bg-surface p-4 shadow-2xs transition-[border-color,box-shadow] duration-fast ease-standard outline-none hover:border-line-strong hover:shadow-md focus-visible:shadow-focus',
                    menuOpen ? 'border-line-strong shadow-md' : 'border-line',
                    className,
                )}
                {...props}
            >
                <div className="flex items-center gap-3">
                    {mark}
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-body font-medium text-ink">{title}</span>
                        {subtitle ? <span className="truncate text-meta text-ink-3">{subtitle}</span> : null}
                    </div>
                    {status ? (
                        <div className="flex flex-none items-center gap-1">
                            {status}
                            {items.length > 0 ? <RowActionsMenu label={`Actions for ${title}`} items={items} /> : null}
                        </div>
                    ) : (
                        // Looks like a button; the whole card is the control.
                        <span className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'flex-none')}>
                            {connectLabel}
                        </span>
                    )}
                </div>

                {description ? (
                    <p className="line-clamp-2 min-h-[2lh] text-description text-ink-3">{description}</p>
                ) : null}

                {footer ? <div className="flex flex-wrap gap-1.5">{footer}</div> : null}
                {activity ? (
                    <div className="-mx-4 mt-auto -mb-4 flex h-10 items-center gap-2 border-t border-line-2 px-4 text-meta text-ink-3 tabular-nums">
                        {activity}
                    </div>
                ) : null}
            </div>
        </RowContextMenu>
    );
}

export { ConnectorCard, ConnectorMark };
export type { ConnectorCardProps };

export type ConnectorMarkProps = React.ComponentProps<typeof ConnectorMark>;
