import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Button,
    EmptyState,
    EmptyStateDescription,
    EmptyStateMedia,
    EmptyStateTitle,
    EntityTile,
    NavRail,
    OnboardingChecklist,
    PageHeader,
    Section,
    SidebarAccountMenu,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    LinkIcon,
    PlusIcon,
    ReceiptTextIcon,
    SettingsIcon,
    UserPlusIcon,
} from 'lucide-react';

const Frame = ({
    path,
    label,
    parent,
    nav,
    children,
}: {
    path: string;
    label: string;
    parent?: string;
    nav?: React.ReactNode;
    children: React.ReactNode;
}) => (
    <AppShell
        persist={false}
        settingsNav={nav}
        rail={
            <NavRail
                currentPath={path}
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
                    {
                        items: [
                            { href: '/', label: 'Overview', icon: GaugeIcon },
                            { href: '/messages', label: 'Messages', icon: InboxIcon },
                        ],
                    },
                    {
                        label: 'Sales',
                        items: [
                            { href: '/customers', label: 'Customers', icon: BuildingIcon },
                            { href: '/invoices', label: 'Invoices', icon: ReceiptTextIcon },
                            { href: '/payments', label: 'Payments', icon: CreditCardIcon },
                        ],
                    },
                    {
                        label: 'Workspace',
                        items: [
                            { href: '/files', label: 'Files', icon: FolderIcon },
                            { href: '/settings', label: 'Settings', icon: SettingsIcon },
                        ],
                    },
                ]}
            />
        }
        header={
            <AppHeader
                trail={[...(parent ? [{ label: parent, href: '#' }] : []), { label, href: null }]}
                actions={<TopBarIconLink href="#" label="Notifications" icon={BellIcon} count={2} />}
            />
        }
    >
        {children}
    </AppShell>
);

const Demo = () => (
    <Frame path="/" label="Overview">
        <PageHeader
            title="Overview"
            tile={<EntityTile size="2xl" shape="square" icon={<GaugeIcon strokeWidth={1.75} />} />}
            description="How the business is doing, and what needs you."
            actions={
                <Button>
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Create invoice
                </Button>
            }
        />
        <OnboardingChecklist
            title="Set up Harbor Studio"
            description="Three steps left to your first paid invoice."
            onDismiss={() => {}}
            steps={[
                { id: 'workspace', title: 'Create the workspace', done: true, doneNote: 'Maya, today' },
                {
                    id: 'bank',
                    title: 'Connect a way to get paid',
                    description:
                        'Customers can then pay an invoice by card, and the money arrives in two working days. Have the number of your bank account at hand.',
                    minutes: 4,
                    done: false,
                    action: (
                        <Button size="sm">
                            <LinkIcon aria-hidden strokeWidth={1.75} />
                            Connect
                        </Button>
                    ),
                    secondaryAction: (
                        <Button size="sm" variant="ghost">
                            Skip for now
                        </Button>
                    ),
                },
                {
                    id: 'team',
                    title: 'Invite your team',
                    description: 'Each person gets an email with a link. You choose what they can see.',
                    minutes: 2,
                    done: false,
                    action: (
                        <Button size="sm">
                            <UserPlusIcon aria-hidden strokeWidth={1.75} />
                            Invite members
                        </Button>
                    ),
                },
                {
                    id: 'invoice',
                    title: 'Send your first invoice',
                    done: false,
                    lockedBy: 'After you connect payments',
                },
            ]}
        />
        <div className="grid gap-6 lg:grid-cols-2">
            <Section title="Latest payments">
                <EmptyState>
                    <EmptyStateMedia>
                        <CreditCardIcon strokeWidth={1.75} />
                    </EmptyStateMedia>
                    <EmptyStateTitle>No payments yet</EmptyStateTitle>
                    <EmptyStateDescription>They arrive here as soon as a customer pays.</EmptyStateDescription>
                </EmptyState>
            </Section>
            <Section title="New customers">
                <EmptyState>
                    <EmptyStateMedia>
                        <BuildingIcon strokeWidth={1.75} />
                    </EmptyStateMedia>
                    <EmptyStateTitle>No customers yet</EmptyStateTitle>
                    <EmptyStateDescription>Add one, or bring them in from a file.</EmptyStateDescription>
                </EmptyState>
            </Section>
        </div>
    </Frame>
);

export default Demo;
