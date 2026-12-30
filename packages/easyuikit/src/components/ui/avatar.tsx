'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Avatar as AvatarPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const AvatarGroupContext = React.createContext<{ size?: AvatarSize } | null>(null);

/** Class variants for {@link Avatar}. */
const avatarVariants = cva(
    'group/avatar relative flex shrink-0 overflow-hidden select-none data-[shape=square]:corner-plate',
    {
        variants: {
            size: {
                xs: 'size-5 text-micro',
                sm: 'size-6 text-caption',
                md: 'size-8 text-meta',
                lg: 'size-10 text-body',
                xl: 'size-12 text-body-lg',
            },
            shape: {
                circle: 'rounded-full',
                square: 'rounded-md',
            },
        },
        defaultVariants: {
            size: 'md',
            shape: 'circle',
        },
    },
);

type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> & VariantProps<typeof avatarVariants>;

/** A person or workspace picture. Use `shape="square"` for workspaces and apps. */
function Avatar({ className, size, shape = 'circle', ...props }: AvatarProps) {
    const group = React.useContext(AvatarGroupContext);
    const resolved = size ?? group?.size ?? 'md';

    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            data-size={resolved}
            data-shape={shape}
            className={cn(avatarVariants({ size: resolved, shape }), className)}
            {...props}
        />
    );
}

/** The image. Hidden until it loads, so the fallback shows on a slow or broken URL. */
function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
    return (
        <AvatarPrimitive.Image
            data-slot="avatar-image"
            className={cn('aspect-square size-full object-cover', className)}
            {...props}
        />
    );
}

/** Shown while the image loads or when there is none. Usually initials from {@link getInitials}. */
function AvatarFallback({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={cn(
                'flex size-full items-center justify-center rounded-[inherit] bg-canvas-sunken font-medium text-ink-2 uppercase',
                className,
            )}
            {...props}
        />
    );
}

/**
 * The initials of a name: the first letters of its first and last word, or only of the first.
 *
 * @param name - A display name or email address.
 * @param most - How many letters there is room for.
 * @returns Uppercase letters, or `#` when the name has none.
 */
function getInitials(name: string, most: 1 | 2 = 2) {
    const words = name
        .split(/\s+/)
        .map((word) => word.replace(/^[^\p{L}\p{N}]+/u, ''))
        .filter(Boolean);
    const chosen = most === 2 && words.length > 1 ? [words[0], words.at(-1)] : words.slice(0, 1);
    return chosen.map(firstLetter).join('') || '#';
}

/** The first letter as a reader sees it: a Bangla letter with its vowel sign is several characters. */
function firstLetter(word = '') {
    const [first] = new Intl.Segmenter().segment(word);
    return first?.segment.toUpperCase() ?? '';
}

type AvatarGroupProps = React.ComponentProps<'div'> & {
    /** Size applied to every avatar inside, and to the overflow count. */
    size?: AvatarSize;
    /** Show at most this many avatars, then a "+N" count. */
    max?: number;
};

/** Overlapping avatars with a surface ring between them and an optional "+N" overflow count. */
function AvatarGroup({ className, size = 'md', max, children, ...props }: AvatarGroupProps) {
    const items = React.Children.toArray(children).filter(React.isValidElement);
    const visible = max !== undefined ? items.slice(0, max) : items;
    const overflow = items.length - visible.length;

    return (
        <AvatarGroupContext.Provider value={{ size }}>
            <div
                data-slot="avatar-group"
                data-size={size}
                className={cn(
                    'flex items-center *:ring-2 *:ring-surface data-[size=lg]:-space-x-2 data-[size=md]:-space-x-1.5 data-[size=sm]:-space-x-1 data-[size=xl]:-space-x-2.5 data-[size=xs]:-space-x-1',
                    className,
                )}
                {...props}
            >
                {visible}
                {overflow > 0 ? <AvatarGroupCount>+{overflow}</AvatarGroupCount> : null}
            </div>
        </AvatarGroupContext.Provider>
    );
}

/** The "+N" chip at the end of an {@link AvatarGroup}. Rendered for you when `max` is set. */
function AvatarGroupCount({ className, ...props }: React.ComponentProps<'span'>) {
    const group = React.useContext(AvatarGroupContext);
    const size = group?.size ?? 'md';

    return (
        <span
            data-slot="avatar-group-count"
            className={cn(
                avatarVariants({ size, shape: 'circle' }),
                'items-center justify-center bg-canvas-sunken font-medium text-ink-2',
                className,
            )}
            {...props}
        />
    );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, avatarVariants, getInitials };
export type { AvatarProps, AvatarSize, AvatarGroupProps };

export type AvatarImageProps = React.ComponentProps<typeof AvatarImage>;
export type AvatarFallbackProps = React.ComponentProps<typeof AvatarFallback>;
export type AvatarGroupCountProps = React.ComponentProps<typeof AvatarGroupCount>;
