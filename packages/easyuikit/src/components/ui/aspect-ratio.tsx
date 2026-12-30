'use client';

import * as React from 'react';
import { AspectRatio as AspectRatioPrimitive } from 'radix-ui';

/** Keeps its child at a fixed width-to-height ratio, e.g. `ratio={16 / 9}` for a video or cover. */
function AspectRatio({ ...props }: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
    return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />;
}

export { AspectRatio };

export type AspectRatioProps = React.ComponentProps<typeof AspectRatio>;
