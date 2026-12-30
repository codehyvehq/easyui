import { Badge, ConnectorCard, ConnectorMark, StatusDot } from '@codehyve/easyui';
import { MailIcon, WebhookIcon } from 'lucide-react';

const Demo = () => (
    <div className="grid gap-4 sm:grid-cols-2">
        <ConnectorCard
            mark={
                <ConnectorMark>
                    <MailIcon strokeWidth={1.75} />
                </ConnectorMark>
            }
            title="Email"
            subtitle="billing@example.com"
            description="Sends invoices and receipts from your own address."
            status={<Badge tone="success">Connected</Badge>}
            menuItems={[{ label: 'Disconnect…', destructive: true, onSelect() {} }]}
            activity={
                <>
                    <StatusDot tone="success" />
                    Last sent 4 minutes ago
                </>
            }
            onOpen={() => {}}
        />
        <ConnectorCard
            mark={
                <ConnectorMark>
                    <WebhookIcon strokeWidth={1.75} />
                </ConnectorMark>
            }
            title="Webhooks"
            subtitle="Your own server"
            description="Tells your server when something is paid or canceled."
            activity={
                <>
                    <StatusDot tone="neutral" />
                    Not set up yet
                </>
            }
            onOpen={() => {}}
        />
    </div>
);

export default Demo;
