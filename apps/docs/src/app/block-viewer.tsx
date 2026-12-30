import {
    AppLink,
    Button,
    CopyButton,
    SegmentedControl,
    SegmentedControlItem,
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@codehyve/easyui';
import { ExternalLinkIcon, MonitorIcon, SmartphoneIcon, TabletIcon } from 'lucide-react';
import { useState } from 'react';

import type { EntryPage } from '../examples.ts';
import { Code } from './code.tsx';
import { type Device, PreviewFrame } from './preview-frame.tsx';

const devices = [
    { value: 'desktop', label: 'Desktop', Icon: MonitorIcon },
    { value: 'tablet', label: 'Tablet', Icon: TabletIcon },
    { value: 'phone', label: 'Phone', Icon: SmartphoneIcon },
] as const;

/** A block at work or its code, at the width of a desktop, a tablet or a phone. */
export function BlockViewer({ entry, about, source, isAlone }: EntryPage & { isAlone?: boolean }) {
    const [view, setView] = useState('preview');
    const [device, setDevice] = useState<Device>('desktop');

    return (
        <section aria-label={entry.name} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <SegmentedControl value={view} onValueChange={setView} aria-label="What to show">
                    <SegmentedControlItem value="preview">Preview</SegmentedControlItem>
                    <SegmentedControlItem value="code">Code</SegmentedControlItem>
                </SegmentedControl>
                {!isAlone && (
                    <div className="flex min-w-0 flex-1 items-baseline gap-2">
                        <h2 className="flex-none text-body">
                            <AppLink href={entry.href} className="rounded-xs font-medium text-ink hover:underline">
                                {entry.name}
                            </AppLink>
                        </h2>
                        <p className="hidden truncate text-description text-ink-3 md:block">{about}</p>
                    </div>
                )}
                <div className="ml-auto flex flex-none items-center gap-2">
                    {view === 'preview' && (
                        <SegmentedControl
                            value={device}
                            onValueChange={(value) => setDevice(value as Device)}
                            aria-label="Width"
                            className="hidden md:inline-flex"
                        >
                            {devices.map(({ value, label, Icon }) => (
                                <SegmentedControlItem key={value} value={value} aria-label={label} title={label}>
                                    <Icon aria-hidden strokeWidth={1.75} />
                                </SegmentedControlItem>
                            ))}
                        </SegmentedControl>
                    )}
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="outline" size="icon" asChild>
                                <a
                                    href={`/preview.html?example=${entry.slug}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Open ${entry.name} alone`}
                                >
                                    <ExternalLinkIcon aria-hidden strokeWidth={1.75} />
                                </a>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Open alone</TooltipContent>
                    </Tooltip>
                    <CopyButton value={source} variant="outline" size="md" className="hidden sm:inline-flex">
                        Copy code
                    </CopyButton>
                </div>
            </div>
            {view === 'preview' ? (
                <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-2xs">
                    <PreviewFrame entry={entry} device={device} />
                </div>
            ) : (
                <Code code={source} className="rounded-panel [&_pre]:max-h-[720px] [&_pre]:overflow-y-auto" />
            )}
        </section>
    );
}
