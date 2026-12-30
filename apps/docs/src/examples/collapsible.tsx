import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@codehyve/easyui';
import { ChevronDownIcon } from 'lucide-react';

const Demo = () => (
    <Collapsible defaultOpen className="flex flex-col items-start gap-3">
        <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm">
                <ChevronDownIcon aria-hidden strokeWidth={1.75} />
                Advanced
            </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="w-full">
            <div className="rounded-card border border-line bg-surface-sunken p-4 text-description text-ink-2">
                Invoices are numbered from 1042. The next one is INV-1043.
            </div>
        </CollapsibleContent>
    </Collapsible>
);

export default Demo;
