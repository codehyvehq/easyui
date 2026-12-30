import { BrandMark, cn } from '@codehyve/easyui';
import type { ReactNode } from 'react';

import { Cards, Controls, Emails, Invite, Notifications, Received, Usage } from './app/home/wall.tsx';

const Column = ({ className, children }: { className: string; children: ReactNode }) => (
    <div className={cn('flex w-72 flex-none flex-col gap-4 *:flex-none', className)}>{children}</div>
);

/**
 * The banner of the README, or the card a link to the project shows. The visual tests take the
 * picture, so it changes with the components in it.
 */
export function Picture({ isSocial }: { isSocial: boolean }) {
    return (
        <div
            className={cn(
                'relative flex h-screen items-center overflow-hidden bg-canvas',
                !isSocial && 'rounded-2xl border border-line',
            )}
        >
            {/* The page behind it stays clear, for the round corners. */}
            <style>{'html, body { background: transparent !important; }'}</style>
            <div className="relative z-1 flex w-120 flex-none flex-col gap-5 pl-14">
                <p className="flex items-center gap-2.5 text-h4 font-semibold text-ink">
                    <BrandMark name="Easy UI" decorative className="size-9" />
                    Easy UI
                </p>
                <h1 className="text-h1 font-semibold text-balance text-ink">Everything a SaaS product is made of</h1>
                <p className="text-lead text-balance text-ink-2">
                    React components, patterns and whole pages, in light and dark.
                </p>
                <p className="text-body text-ink-3">Inertia · Next.js · React Router · TanStack</p>
            </div>
            <div aria-hidden inert className="absolute inset-y-0 right-0 left-132 flex gap-4 overflow-hidden">
                <Column className="mt-8">
                    <Received />
                    <Notifications />
                </Column>
                <Column className="-mt-20">
                    <Emails />
                    <Controls />
                    <Cards />
                </Column>
                <Column className="mt-14">
                    <Usage />
                    <Invite />
                </Column>
            </div>
        </div>
    );
}
