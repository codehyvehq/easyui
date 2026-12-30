'use client';

import type { ReactNode } from 'react';
import { coverLink } from '../../lib/focus.js';
import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import { List, ListItem, ListItemContent, ListItemDescription, ListItemLeading, ListItemTrailing } from '../ui/list.js';
import { StatusDot } from '../ui/status-dot.js';

export interface Notification {
    id: string;
    /** What happened, in one line. */
    title: ReactNode;
    /** One quiet line under it. */
    description?: ReactNode;
    /** When, written short, such as "2h". */
    time: string;
    /** An `EntityTile` or an `Avatar`. */
    tile: ReactNode;
    unread?: boolean;
    href: string;
}

export interface NotificationListProps {
    items: Array<Notification>;
    /** Marks them all as read. Leave it out to have no button. */
    onReadAll?: () => void;
    title?: string;
    className?: string;
}

/** What happened while someone was away: the news in a popover or a page, the unread ones marked. */
export function NotificationList({ items, onReadAll, title = 'Notifications', className }: NotificationListProps) {
    const unread = items.filter((item) => item.unread).length;

    return (
        <section aria-label={title} className={cn('flex min-w-0 flex-col', className)}>
            <div className="flex h-12 items-center justify-between gap-3 border-b border-line-2 px-4">
                <h2 className="text-body font-medium text-ink">
                    {title}
                    {unread > 0 && <span className="ml-2 font-normal text-ink-3 tabular-nums">{unread}</span>}
                </h2>
                {onReadAll && (
                    <Button variant="ghost" size="sm" disabled={unread === 0} onClick={onReadAll}>
                        Mark all as read
                    </Button>
                )}
            </div>
            <List>
                {items.map((item) => (
                    <ListItem
                        key={item.id}
                        className="relative transition-colors duration-fast ease-standard hover:bg-hover-subtle"
                    >
                        <ListItemLeading>{item.tile}</ListItemLeading>
                        <ListItemContent>
                            <AppLink
                                href={item.href}
                                className={cn(
                                    'truncate',
                                    coverLink,
                                    item.unread ? 'font-medium text-ink' : 'text-ink-2',
                                )}
                            >
                                {item.title}
                            </AppLink>
                            {item.description && <ListItemDescription>{item.description}</ListItemDescription>}
                        </ListItemContent>
                        <ListItemTrailing className="gap-2 text-meta">
                            {item.time}
                            <span className="flex w-2 justify-center">
                                {item.unread && <StatusDot tone="brand" label="Unread" />}
                            </span>
                        </ListItemTrailing>
                    </ListItem>
                ))}
            </List>
        </section>
    );
}
