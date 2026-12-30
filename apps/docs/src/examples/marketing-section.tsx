import { FeatureCard, MarketingSection } from '@codehyve/easyui';
import { ReceiptTextIcon, ShieldIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <MarketingSection
        reveal={false}
        title="Built for small teams"
        lead="Members, roles and billing work on the first day."
    >
        <div className="grid gap-4 sm:grid-cols-3">
            <FeatureCard titleAs="h3" icon={UsersIcon} title="Members and roles">
                Decide who sees what.
            </FeatureCard>
            <FeatureCard titleAs="h3" icon={ReceiptTextIcon} title="Invoices">
                Sent on time, every time.
            </FeatureCard>
            <FeatureCard titleAs="h3" icon={ShieldIcon} title="Audit log">
                Know who changed what.
            </FeatureCard>
        </div>
    </MarketingSection>
);

export default Demo;
