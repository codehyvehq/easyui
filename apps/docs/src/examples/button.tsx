import { Button } from '@codehyve/easyui';
import { EllipsisIcon, PlusIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
            <Button>
                <PlusIcon aria-hidden strokeWidth={1.75} />
                Create invoice
            </Button>
            <Button variant="outline">Export</Button>
            <Button variant="secondary">Duplicate</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="brand">Upgrade</Button>
            <Button variant="link">View all</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
            <Button variant="destructive">Delete workspace</Button>
            <Button variant="destructive-outline">Remove member</Button>
            <Button loading>Saving</Button>
            <Button disabled>Disabled</Button>
            <Button variant="outline" size="icon" aria-label="More actions">
                <EllipsisIcon aria-hidden strokeWidth={1.75} />
            </Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
                <Button key={size} size={size} variant="outline">
                    Size {size}
                </Button>
            ))}
        </div>
    </div>
);

export default Demo;
