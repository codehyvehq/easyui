import { EntityTile, NavRail, SidebarAccountMenu, SidebarProvider, type NavGroup } from '@codehyve/easyui';
import {
    BuildingIcon,
    CreditCardIcon,
    GaugeIcon,
    InboxIcon,
    LayersIcon,
    ReceiptTextIcon,
    UsersIcon,
} from 'lucide-react';

const Demo = () => (
    <SidebarProvider persist={false} className="min-h-0 w-fit">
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
            groups={
                [
                    {
                        items: [
                            { href: '/', label: 'Overview', icon: GaugeIcon },
                            { href: '/messages', label: 'Messages', icon: InboxIcon, badge: 4 },
                        ],
                    },
                    {
                        label: 'Customers',
                        items: [
                            { href: '/workspaces', label: 'Workspaces', icon: BuildingIcon },
                            { href: '/users', label: 'Users', icon: UsersIcon },
                        ],
                    },
                    {
                        label: 'Billing',
                        items: [
                            { href: '/plans', label: 'Plans', icon: LayersIcon },
                            { href: '/invoices', label: 'Invoices', icon: ReceiptTextIcon },
                            { href: '/payments', label: 'Payments', icon: CreditCardIcon },
                        ],
                    },
                ] as Array<NavGroup>
            }
        />
    </SidebarProvider>
);

export default Demo;
