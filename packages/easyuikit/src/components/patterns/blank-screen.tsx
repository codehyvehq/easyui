import * as React from 'react';
import { ConstructionIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { EmptyState, EmptyStateDescription, EmptyStateMedia, EmptyStateTitle } from '../ui/empty-state.js';
import { PageHeader } from './page-header.js';

type BlankPanelProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** Defaults to "Not built yet". */
    title?: React.ReactNode;
    /** Defaults to a line saying the screen comes in a later release. */
    description?: React.ReactNode;
};

/**
 * The body of a screen that has a place in the navigation but nothing built yet: a quiet dashed
 * panel, lighter than an empty state, so a placeholder never competes with real content.
 */
function BlankPanel({
    className,
    title = 'Not built yet',
    description = 'This page is reserved in the navigation. Its screen comes in a later release.',
    ...props
}: BlankPanelProps) {
    return (
        <EmptyState data-slot="blank-panel" variant="dashed" size="lg" className={cn(className)} {...props}>
            <EmptyStateMedia>
                <ConstructionIcon strokeWidth={1.75} />
            </EmptyStateMedia>
            <EmptyStateTitle>{title}</EmptyStateTitle>
            <EmptyStateDescription>{description}</EmptyStateDescription>
        </EmptyState>
    );
}

type BlankScreenProps = {
    /** The screen's heading, matching its row in the navigation. */
    title: string;
    /** What the screen will be for. */
    description?: string;
    className?: string;
};

/** A whole placeholder screen: its {@link PageHeader}, then a {@link BlankPanel}. */
function BlankScreen({ title, description, className }: BlankScreenProps) {
    return (
        <div data-slot="blank-screen" className={cn('flex flex-col gap-6', className)}>
            <PageHeader title={title} description={description} />
            <BlankPanel />
        </div>
    );
}

export { BlankScreen, BlankPanel };
export type { BlankScreenProps, BlankPanelProps };
