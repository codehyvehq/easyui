import { AppHeader, AppShell, BlankPanel, EntityTile, NavRail, PageHeader, SidebarAccountMenu } from '@codehyve/easyui';
import { BuildingIcon, GaugeIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <AppShell
        persist={false}
        rail={
            <NavRail
                currentPath="/workspaces"
                onSearch={() => {}}
                header={
                    <SidebarAccountMenu
                        title="Harbor Studio"
                        subtitle="Pro plan"
                        mark={<EntityTile shape="square" name="Harbor Studio" decorative />}
                        user={{ name: 'Maya Lindqvist', email: 'maya@example.com' }}
                        onSignOut={() => {}}
                    />
                }
                groups={[
                    { items: [{ href: '/', label: 'Overview', icon: GaugeIcon }] },
                    {
                        label: 'Customers',
                        items: [
                            { href: '/workspaces', label: 'Workspaces', icon: BuildingIcon },
                            { href: '/users', label: 'Users', icon: UsersIcon },
                        ],
                    },
                ]}
            />
        }
        header={<AppHeader trail={[{ label: 'Workspaces', href: null }]} />}
    >
        <PageHeader
            title="Workspaces"
            tile={<EntityTile size="2xl" shape="square" icon={<BuildingIcon strokeWidth={1.75} />} />}
            description="Everyone who has signed up, and the plan they are on."
        />
        <BlankPanel title="The page goes here" description="Up to 1400px wide, with 24px on every side." />
    </AppShell>
);

export default Demo;
