'use client';

import * as React from 'react';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';

type AuthLayoutProps = {
    /**
     * The product's logo, e.g. a {@link BrandLogo}; linked to `logoHref`. Its text (or an image's
     * alt) names the link, so the name matches what people see.
     */
    logo: React.ReactNode;
    /** Where the logo links. Defaults to `/`. */
    logoHref?: string;
    /** Over the card, e.g. a stepper for the first steps. */
    header?: React.ReactNode;
    /** Under the form: the other way round ("New here? Create an account"). */
    below?: React.ReactNode;
    /** The width of the form: `md` (400px) for signing in, `lg` (480px) for more choices, `xl` (560px) for the first steps. */
    size?: 'md' | 'lg' | 'xl';
    /**
     * A panel beside the form from `lg` up, an {@link AuthShowcase}. The form then stands on the
     * surface without a card. Below `lg` the panel is hidden.
     */
    aside?: React.ReactNode;
    /** At the foot of the page, e.g. the terms, the privacy page and a way to get help. */
    footer?: React.ReactNode;
    /** An `AuthHeading`, then the form. */
    children: React.ReactNode;
};

const WIDTHS = { md: 'max-w-[25rem]', lg: 'max-w-[30rem]', xl: 'max-w-[35rem]' } as const;

/**
 * The page around every form outside the app: signing in and up, a lost password, a code, an
 * invitation. The logo, one card in the middle, the way to the other page under it, and the legal
 * links at the foot. With `aside` the page is split, the form at the start and the product beside
 * it. Use the split page for signing up and in, and the card for every step after that.
 */
function AuthLayout({ logo, logoHref = '/', header, below, size = 'md', aside, footer, children }: AuthLayoutProps) {
    const mark = (
        <AppLink
            href={logoHref}
            className="relative touch-target rounded-control outline-none focus-visible:shadow-focus"
        >
            {logo}
        </AppLink>
    );
    const foot = footer ? (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-description text-ink-3 [&_a]:rounded-xs [&_a]:outline-none [&_a:focus-visible]:shadow-focus [&_a:hover]:text-ink">
            {footer}
        </div>
    ) : null;
    const other = below ? <p className="text-center text-description text-ink-2">{below}</p> : null;

    if (!aside) {
        return (
            <div data-slot="auth-layout" className="flex min-h-dvh flex-col items-center bg-canvas px-4 py-6 sm:py-8">
                <main className={cn('my-auto flex w-full flex-col items-center gap-6 py-6', WIDTHS[size])}>
                    {mark}
                    {header ? <div className="w-full">{header}</div> : null}
                    <div className="flex w-full flex-col gap-6 rounded-panel border border-line bg-surface p-6 shadow-2xs sm:p-8">
                        {children}
                    </div>
                    {other}
                </main>
                {foot}
            </div>
        );
    }

    return (
        <div data-slot="auth-layout" className="grid min-h-dvh bg-surface lg:grid-cols-2">
            <div className="flex min-h-dvh flex-col gap-6 px-4 py-6 sm:px-8 sm:py-8">
                <div className="flex min-h-8 items-center">{mark}</div>
                <main className={cn('m-auto flex w-full flex-col gap-6 py-6', WIDTHS[size])}>
                    {header}
                    {children}
                    {other}
                </main>
                <div className="flex justify-center lg:justify-start">{foot}</div>
            </div>
            <aside data-slot="auth-layout-aside" className="sticky top-0 hidden h-dvh p-3 lg:block">
                {aside}
            </aside>
        </div>
    );
}

type AuthHeadingProps = Omit<React.ComponentProps<'header'>, 'title'> & {
    /** The page's `h1`, such as "Sign in to Easy". */
    title: React.ReactNode;
    /** One or two lines on what the page asks for. Name the address or the workspace it is about. */
    description?: React.ReactNode;
    /** Over the title on a page about one thing, such as an envelope or a workspace's tile. */
    icon?: React.ReactNode;
};

/** The top of every auth page: what it is, and one line on what it asks for. */
function AuthHeading({ title, description, icon, className, ...props }: AuthHeadingProps) {
    return (
        <header data-slot="auth-heading" className={cn('flex flex-col gap-1.5', className)} {...props}>
            {icon ? (
                <span
                    aria-hidden
                    className="mb-3 grid size-11 place-items-center rounded-control border border-line bg-surface text-ink-2 shadow-2xs has-[[data-slot=entity-tile]]:border-0 has-[[data-slot=entity-tile]]:shadow-none [&>svg]:size-5"
                >
                    {icon}
                </span>
            ) : null}
            <h1 className="text-page-title text-balance text-ink">{title}</h1>
            {description && <p className="text-body text-pretty text-ink-2">{description}</p>}
        </header>
    );
}

/** A link in the text around an auth form, through `LinkProvider`. */
function AuthLink({ className, ...props }: React.ComponentProps<'a'> & { href: string }) {
    return (
        <AppLink
            className={cn(
                'relative touch-target rounded-xs font-medium text-brand-deep underline-offset-4 outline-none hover:underline focus-visible:shadow-focus',
                className,
            )}
            {...props}
        />
    );
}

/** Google's mark, in its own colors, as its rules ask. */
function GoogleMark(props: React.ComponentProps<'svg'>) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden className="size-4" {...props}>
            <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
        </svg>
    );
}

type AuthProvidersProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** One to three ways. The one most people use stands first, over the full width. */
    providers: ReadonlyArray<{ id: string; label: string; icon?: React.ReactNode; onSelect: () => void }>;
    /** Between them and the form. Defaults to "or". */
    divider?: React.ReactNode;
};

/** The ways in without a password, then a line between them and the form. */
function AuthProviders({ providers, divider = 'or', className, ...props }: AuthProvidersProps) {
    const [first, ...others] = providers;
    if (!first) return null;
    const button = ({ id, label, icon, onSelect }: (typeof providers)[number]) => (
        <Button key={id} type="button" variant="outline" size="xl" className="w-full px-3" onClick={onSelect}>
            {icon}
            {label}
        </Button>
    );
    return (
        <div data-slot="auth-providers" className={cn('flex flex-col gap-2', className)} {...props}>
            {button(first)}
            {others.length > 0 ? (
                <div className={cn('grid gap-2', others.length > 1 && 'grid-cols-2')}>{others.map(button)}</div>
            ) : null}
            <div className="mt-4 flex items-center gap-3 text-description text-ink-3 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
                {divider}
            </div>
        </div>
    );
}

type AuthShowcaseProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** What the product does for the one who reads it. */
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Two to four things that are true today. */
    points?: ReadonlyArray<{ icon: React.ReactNode; title: string; description?: string }>;
    /** A small real piece of the product, such as a card of its overview. Decoration, so it is hidden from screen readers. */
    children?: React.ReactNode;
};

/** The panel beside the form of a split `AuthLayout`: the promise, a piece of the product, and what is in it. */
function AuthShowcase({ title, description, points = [], children, className, ...props }: AuthShowcaseProps) {
    return (
        <div
            data-slot="auth-showcase"
            className={cn(
                'flex h-full flex-col justify-center overflow-hidden rounded-panel border border-line bg-canvas px-10 py-12 xl:px-16',
                className,
            )}
            {...props}
        >
            <div className="mx-auto flex w-full max-w-[32rem] flex-col gap-8">
                <div className="flex flex-col gap-2">
                    <p className="text-h3 font-medium text-balance text-ink">{title}</p>
                    {description ? <p className="text-body-lg text-pretty text-ink-2">{description}</p> : null}
                </div>
                {children ? (
                    <div aria-hidden inert>
                        {children}
                    </div>
                ) : null}
                {points.length > 0 ? (
                    <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                        {points.map((point) => (
                            <li key={point.title} className="flex gap-3">
                                <span aria-hidden className="mt-0.5 shrink-0 text-ink-3 [&_svg]:size-4">
                                    {point.icon}
                                </span>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-body font-medium text-ink">{point.title}</span>
                                    {point.description ? (
                                        <span className="text-description text-pretty text-ink-3">
                                            {point.description}
                                        </span>
                                    ) : null}
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        </div>
    );
}

export { AuthHeading, AuthLayout, AuthLink, AuthProviders, AuthShowcase, GoogleMark };
export type { AuthHeadingProps, AuthLayoutProps, AuthProvidersProps, AuthShowcaseProps };

export type AuthLinkProps = React.ComponentProps<typeof AuthLink>;
export type GoogleMarkProps = React.ComponentProps<typeof GoogleMark>;
