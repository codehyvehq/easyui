import type { ReactNode } from 'react';
import { cn } from '../../lib/utils.js';
import { EntityTile } from '../ui/entity-tile.js';

export interface ThreadMessage {
    id: string;
    author: string;
    /** Beside the name, such as an address or a role. */
    about?: string;
    time: string;
    body: ReactNode;
    /** Written by the team, not by the person who wrote in. */
    isOurs?: boolean;
}

export interface MessageThreadProps {
    label: string;
    messages: Array<ThreadMessage>;
    className?: string;
}

/** A conversation in the order it was written, joined by a line: support messages, comments, a review. */
export function MessageThread({ label, messages, className }: MessageThreadProps) {
    return (
        <ol aria-label={label} className={cn('flex flex-col', className)}>
            {messages.map((message, at) => (
                <li key={message.id} className="relative flex gap-3 pb-6 last:pb-0">
                    {at < messages.length - 1 && (
                        <span aria-hidden className="absolute top-9 bottom-1 left-3.5 w-px bg-line" />
                    )}
                    <EntityTile
                        name={message.author}
                        shape="round"
                        size="md"
                        className={message.isOurs ? 'bg-brand-bg text-brand-deep' : undefined}
                    />
                    <article className="min-w-0 flex-1">
                        <header className="flex h-7 items-center gap-2 text-description">
                            <span className="truncate font-medium text-ink">{message.author}</span>
                            {message.about && <span className="min-w-0 truncate text-ink-3">{message.about}</span>}
                            <time className="ml-auto shrink-0 text-meta text-ink-3">{message.time}</time>
                        </header>
                        <div className="text-body wrap-anywhere text-ink-2">{message.body}</div>
                    </article>
                </li>
            ))}
        </ol>
    );
}
