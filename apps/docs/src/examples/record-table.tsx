import { Badge, EntityTile, ListCard, RecordTable } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Workspaces">
        <RecordTable
            label="Workspaces"
            heading="Workspace"
            rows={[
                {
                    id: 1,
                    name: 'Harbor Studio',
                    owner: 'Maya Lindqvist',
                    plan: 'Pro',
                    tone: 'success' as const,
                    status: 'Active',
                    since: '17 Mar 2026',
                },
                {
                    id: 2,
                    name: 'Field Notes',
                    owner: 'Jonas Weber',
                    plan: 'Starter',
                    tone: 'info' as const,
                    status: 'Trial',
                    since: '12 Mar 2026',
                },
                {
                    id: 3,
                    name: 'Oak and Iron',
                    owner: 'Priya Raman',
                    plan: 'Business',
                    tone: 'warning' as const,
                    status: 'Past due',
                    since: '2 Feb 2026',
                },
            ]}
            keyOf={(row) => row.id}
            name={(row) => row.name}
            about={(row) => row.owner}
            tile={(row) => <EntityTile shape="square" size="lg" name={row.name} />}
            href={(row) => `#${row.id}`}
            columns={[
                { label: 'Plan', cell: (row) => row.plan },
                { label: 'Status', shows: 'always', cell: (row) => <Badge tone={row.tone}>{row.status}</Badge> },
                { label: 'Created', shows: 'medium', isEnd: true, isQuiet: true, cell: (row) => row.since },
            ]}
        />
    </ListCard>
);

export default Demo;
