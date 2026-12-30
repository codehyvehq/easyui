import { Button, UsageCard } from '@codehyve/easyui';
import { ArrowUpIcon, FolderIcon, MailIcon, ReceiptTextIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <UsageCard
        className="max-w-xl"
        period="March · starts again on 1 April"
        action={
            <Button size="sm" variant="outline">
                <ArrowUpIcon aria-hidden strokeWidth={1.75} />
                Upgrade
            </Button>
        }
        items={[
            { label: 'Seats', icon: <UsersIcon strokeWidth={1.75} />, value: 12, max: 25 },
            {
                label: 'Storage',
                icon: <FolderIcon strokeWidth={1.75} />,
                value: 46,
                max: 50,
                unit: 'GB',
                note: 'At 50 GB new files are refused. Nothing is deleted.',
            },
            { label: 'Emails', icon: <MailIcon strokeWidth={1.75} />, value: 2140, max: 10000 },
            { label: 'Invoices', icon: <ReceiptTextIcon strokeWidth={1.75} />, value: 86 },
        ]}
    />
);

export default Demo;
