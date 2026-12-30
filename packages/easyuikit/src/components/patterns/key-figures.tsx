import type { ReactNode } from 'react';
import { coverLink } from '../../lib/focus.js';
import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { Stat, StatDescription, StatLabel, StatValue } from '../ui/stat.js';

export interface KeyFiguresProps {
    /** The accessible name of the row. */
    label?: string;
    /** Two to four `KeyFigure`s. */
    children: ReactNode;
    className?: string;
}

/** The key figures of a page in one card: two by two, and in one row where there is room. */
export function KeyFigures({ label = 'Key figures', children, className }: KeyFiguresProps) {
    return (
        <div className="@container">
            <ul
                aria-label={label}
                className={cn(
                    'grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line-2 shadow-2xs @min-[720px]:grid-cols-4',
                    className,
                )}
            >
                {children}
            </ul>
        </div>
    );
}

export interface KeyFigureProps {
    name: string;
    /** The number, already written out, or a word in its place. */
    value: ReactNode;
    /** Where all of the figure leads. */
    href?: string;
    /** How it changed, or what is behind it. One line. */
    children?: ReactNode;
}

/** One number of a `KeyFigures` card. With `href` all of it is a link. */
export function KeyFigure({ name, value, href, children }: KeyFigureProps) {
    return (
        <li
            className={cn(
                'relative flex min-w-0 bg-surface p-4',
                href && 'transition-colors duration-fast ease-standard hover:bg-canvas',
            )}
        >
            <Stat className="flex-1">
                <StatLabel className="overflow-visible whitespace-normal">
                    {href ? (
                        <AppLink href={href} className={coverLink}>
                            {name}
                        </AppLink>
                    ) : (
                        name
                    )}
                </StatLabel>
                <StatValue>{value}</StatValue>
                <StatDescription className="min-h-5 flex-wrap">{children}</StatDescription>
            </Stat>
        </li>
    );
}
