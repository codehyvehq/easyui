import type * as React from 'react';
import { cn } from '../../lib/utils.js';
import { getInitials } from '../ui/avatar.js';

/** An uploaded image in a light and a dark version; either may be missing. */
type ThemedImageSource = { light?: string | null; dark?: string | null };

/**
 * An image for the current theme: the light file in light mode, the dark one under `.dark`. When
 * only one is given it shows in its theme only; pair it with a fallback for the other.
 */
function ThemedImage({ image, alt, className }: { image: ThemedImageSource; alt: string; className?: string }) {
    return (
        <>
            {image.light && <img src={image.light} alt={alt} className={cn(className, 'dark:hidden')} />}
            {image.dark && <img src={image.dark} alt={alt} className={cn(className, 'hidden dark:block')} />}
        </>
    );
}

/** Classes that show the built-in fallback only in the themes with no image. */
function fallbackVisibility(image: ThemedImageSource | undefined, display: 'grid' | 'inline-flex') {
    if (!image) return '';
    if (image.light && image.dark) return 'hidden';
    if (image.light) return display === 'grid' ? 'hidden dark:grid' : 'hidden dark:inline-flex';
    if (image.dark) return 'dark:hidden';
    return '';
}

/**
 * A brand's mark: its icon, else its initial on an accent square. Sized by its container
 * (`className`, default `size-7`), so it fits a rail row or a page header alike. `decorative`
 * hides it from assistive technology, for when the brand's name is written beside it.
 */
function BrandMark({
    name,
    icon,
    decorative,
    className,
}: {
    name: string;
    icon?: ThemedImageSource;
    decorative?: boolean;
    className?: string;
}) {
    return (
        <>
            {icon && (
                <ThemedImage
                    image={icon}
                    alt={decorative ? '' : name}
                    className={cn('size-7 flex-none rounded-[28%] object-contain', className)}
                />
            )}
            <span
                role={decorative ? undefined : 'img'}
                aria-label={decorative ? undefined : name}
                aria-hidden={decorative || undefined}
                className={cn(
                    '@container grid size-7 flex-none place-items-center rounded-[28%] bg-brand leading-none font-semibold text-white select-none',
                    className,
                    fallbackVisibility(icon, 'grid'),
                )}
            >
                {/* Drawn from an attribute, so the initial isn't text: a link's visible name is the brand's name alone. */}
                <span
                    aria-hidden
                    data-initial={getInitials(name, 1)}
                    className="text-[62cqi] before:content-[attr(data-initial)]"
                />
            </span>
        </>
    );
}

/** A brand's logo: its uploaded logo, else the {@link BrandMark} and its name. */
function BrandLogo({
    name,
    logo,
    icon,
    className,
}: {
    name: string;
    logo?: ThemedImageSource;
    icon?: ThemedImageSource;
    className?: string;
}) {
    return (
        <>
            {logo && (
                <ThemedImage
                    image={logo}
                    alt={name}
                    className={cn('h-7 w-auto max-w-60 object-contain sm:h-[34px]', className)}
                />
            )}
            <span
                className={cn(
                    'inline-flex h-7 items-center gap-2 text-[22px] font-semibold tracking-[-0.03em] text-ink select-none sm:h-[34px] sm:text-[26px]',
                    className,
                    fallbackVisibility(logo, 'inline-flex'),
                )}
            >
                <BrandMark name={name} icon={icon} decorative className="size-[1.15em]" />
                {name}
            </span>
        </>
    );
}

export { BrandLogo, BrandMark, ThemedImage };
export type { ThemedImageSource };

export type BrandLogoProps = React.ComponentProps<typeof BrandLogo>;
export type BrandMarkProps = React.ComponentProps<typeof BrandMark>;
export type ThemedImageProps = React.ComponentProps<typeof ThemedImage>;
