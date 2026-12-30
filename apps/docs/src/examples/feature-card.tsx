import { Badge, FeatureCard } from '@codehyve/easyui';
import { ReceiptTextIcon, ShieldIcon } from 'lucide-react';

const Demo = () => (
    <div className="grid gap-4 sm:grid-cols-2">
        <FeatureCard icon={ReceiptTextIcon} title="Invoices" href="#">
            They go out on time and follow up on their own.
        </FeatureCard>
        <FeatureCard icon={ShieldIcon} title="Audit log" badge={<Badge tone="feature">New</Badge>}>
            Every change, with who made it and when.
        </FeatureCard>
    </div>
);

export default Demo;
