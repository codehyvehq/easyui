'use client';

import * as React from 'react';
import { LaptopIcon, SmartphoneIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Badge } from '../ui/badge.js';
import { Button } from '../ui/button.js';
import { EntityTile } from '../ui/entity-tile.js';

/** One browser or app that is signed in. */
type Session = {
    id: string;
    /** The browser and the system, such as "Chrome on macOS". */
    device: string;
    kind?: 'desktop' | 'phone';
    /** About where, from its address, such as "Oslo, Norway". */
    place?: string;
    /** When it was last used, such as "2 hours ago". */
    lastActive: string;
    /** The one this list is read on. */
    isCurrent?: boolean;
};

type SessionListProps = Omit<React.ComponentProps<'ul'>, 'children'> & {
    sessions: ReadonlyArray<Session>;
    /** Signs one out. The current one has no button. */
    onSignOut: (session: Session) => void;
};

/** Where someone is signed in, the current place first, with a way to end each of the others. */
function SessionList({ sessions, onSignOut, className, ...props }: SessionListProps) {
    return (
        <ul data-slot="session-list" className={cn('divide-y divide-line-2', className)} {...props}>
            {sessions.map((session) => (
                <li key={session.id} className="flex h-15 items-center gap-3 px-4">
                    <EntityTile
                        shape="square"
                        size="lg"
                        icon={
                            session.kind === 'phone' ? (
                                <SmartphoneIcon strokeWidth={1.75} />
                            ) : (
                                <LaptopIcon strokeWidth={1.75} />
                            )
                        }
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className="flex items-center gap-2 text-body font-medium text-ink">
                            <span className="truncate">{session.device}</span>
                            {session.isCurrent ? (
                                <Badge tone="success" size="sm">
                                    This device
                                </Badge>
                            ) : null}
                        </span>
                        <span className="truncate text-description text-ink-3">
                            {[session.place, session.lastActive].filter(Boolean).join(' · ')}
                        </span>
                    </div>
                    {session.isCurrent ? null : (
                        <Button
                            variant="outline"
                            size="sm"
                            aria-label={`Sign out ${session.device}`}
                            onClick={() => onSignOut(session)}
                        >
                            Sign out
                        </Button>
                    )}
                </li>
            ))}
        </ul>
    );
}

export { SessionList };
export type { Session, SessionListProps };
