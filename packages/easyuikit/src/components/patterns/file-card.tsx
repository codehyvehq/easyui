import type { ReactNode } from 'react';
import { coverLink } from '../../lib/focus.js';
import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';

export interface FileCardProps {
    name: string;
    /** The line under the name, such as "PNG · 240 KB". */
    about: ReactNode;
    /** Its picture, or an icon of its kind. */
    preview: ReactNode;
    href: string;
    /** At the end of the caption, such as a `RowActionsMenu`. */
    actions?: ReactNode;
    selected?: boolean;
}

/** A file or a folder in a grid: its preview over its name, all of it one link. */
export function FileCard({ name, about, preview, href, actions, selected }: FileCardProps) {
    return (
        <article
            data-selected={selected || undefined}
            className="group/file relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-2xs transition-[border-color,box-shadow] duration-fast ease-standard hover:border-line-strong hover:shadow-xs data-[selected]:border-brand data-[selected]:bg-selected"
        >
            <div className="grid aspect-4/3 place-items-center overflow-hidden border-b border-line-2 bg-surface-sunken text-ink-4 [&_img]:size-full [&_img]:object-cover [&_svg:not([class*='size-'])]:size-8">
                {preview}
            </div>
            <div className="flex h-15 items-center gap-2 px-3">
                <div className="min-w-0 flex-1">
                    <AppLink
                        href={href}
                        title={name}
                        className={cn('block truncate text-description font-medium text-ink', coverLink)}
                    >
                        {name}
                    </AppLink>
                    <div className="truncate text-meta text-ink-3">{about}</div>
                </div>
                {actions && <div className="relative z-raised shrink-0">{actions}</div>}
            </div>
        </article>
    );
}
