import { Heading, Text } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-3">
        <Heading size="h2" level={2}>
            Built for small teams
        </Heading>
        <Heading size="page-title" level={1}>
            Workspaces
        </Heading>
        <Heading size="section-title" level={2}>
            Recent activity
        </Heading>
        <Text size="reading" className="max-w-reading">
            A workspace holds your team, your plan and everything you make together.
        </Text>
        <Text>Changes are saved for the whole workspace.</Text>
        <Text size="description" tone="tertiary">
            Shown on invoices and receipts.
        </Text>
        <Text size="meta" tone="tertiary">
            Updated 2 hours ago
        </Text>
    </div>
);

export default Demo;
