import * as React from 'react';
import {
    Alert,
    AlertDescription,
    AlertTitle,
    AppHeader,
    AppShell,
    Badge,
    Button,
    EntityTile,
    KeyFigure,
    KeyFigures,
    NavRail,
    PageHeader,
    PaymentMethod,
    RecordTable,
    RowActionsMenu,
    Section,
    SettingsMenu,
    SidebarAccountMenu,
    TopBarIconLink,
    UsageCard,
} from '@codehyve/easyui';
import {
    ArrowUpIcon,
    BellIcon,
    BuildingIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    MailIcon,
    PlusIcon,
    ReceiptTextIcon,
    SettingsIcon,
    ShieldIcon,
    TriangleAlertIcon,
    UserIcon,
    UsersIcon,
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
const SettingsFrame = ({ path, label, children }: { path: string; label: string; children: React.ReactNode }) => (
    <Frame
        path="/settings"
        label={label}
        parent="Settings"
        nav={
            <SettingsMenu
                currentPath={path}
                groups={[
                    {
                        label: 'Workspace',
                        items: [
                            { href: '/settings/general', label: 'General', icon: SettingsIcon },
                            { href: '/settings/members', label: 'Members', icon: UsersIcon },
                            { href: '/settings/billing', label: 'Billing', icon: CreditCardIcon },
                        ],
                    },
                    {
                        label: 'You',
                        items: [
                            { href: '/settings/profile', label: 'Profile', icon: UserIcon },
                            { href: '/settings/security', label: 'Security', icon: ShieldIcon },
                        ],
                    },
                ]}
            />
        }
    >
        {children}
    </Frame>
);

const Demo = () => (
    <SettingsFrame path="/settings/billing" label="Billing">
        <PageHeader
            title="Billing"
            tile={<EntityTile size="2xl" shape="square" icon={<CreditCardIcon strokeWidth={1.75} />} />}
            description="Your plan, what you use of it, and every invoice."
            actions={
                <Button>
                    <ArrowUpIcon aria-hidden strokeWidth={1.75} />
                    Change plan
                </Button>
            }
        />
        <Alert tone="warning">
            <TriangleAlertIcon strokeWidth={1.75} />
            <AlertTitle>Your card expires this month</AlertTitle>
            <AlertDescription>Add a new one before 31 March to keep the Pro plan.</AlertDescription>
        </Alert>
        <KeyFigures>
            <KeyFigure name="Plan" value="Pro">
                Billed every year
            </KeyFigure>
            <KeyFigure name="Next payment" value="$276.00">
                On 17 Mar 2027
            </KeyFigure>
            <KeyFigure name="Seats" value="12">
                of 25 used
            </KeyFigure>
            <KeyFigure name="Paid this year" value="$276.00">
                1 invoice
            </KeyFigure>
        </KeyFigures>
        <Section title="Usage" card={false}>
            <UsageCard
                title="March 2026"
                period="Starts again on 1 April"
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
                ]}
            />
        </Section>
        <Section
            title="Ways to pay"
            action={
                <Button size="sm" variant="outline">
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Add card
                </Button>
            }
            contentClassName="divide-y divide-line-2"
        >
            <PaymentMethod
                brand="Visa"
                last4="4242"
                expires="03/2026"
                state="expiring"
                isDefault
                actions={
                    <Button size="sm" variant="outline">
                        Replace
                    </Button>
                }
            />
            <PaymentMethod
                brand="Mastercard"
                last4="8210"
                expires="11/2028"
                actions={
                    <RowActionsMenu
                        label="Actions for Mastercard ending in 8210"
                        items={[
                            { label: 'Make default', onSelect() {} },
                            { label: 'Remove…', destructive: true, separator: true, onSelect() {} },
                        ]}
                    />
                }
            />
        </Section>
        <Section title="Invoices">
            <RecordTable
                label="Invoices"
                heading="Invoice"
                rows={[
                    ['INV-1042', 'Pro, 17 Mar 2026 to 16 Mar 2027', 'Paid', '17 Mar 2026', '$276.00'],
                    ['INV-0871', 'Pro, 17 Mar 2025 to 16 Mar 2026', 'Paid', '17 Mar 2025', '$276.00'],
                ]}
                keyOf={(row) => row[0]!}
                name={(row) => row[0]!}
                about={(row) => row[1]}
                href={(row) => `#${row[0]}`}
                tile={() => <EntityTile shape="square" size="lg" icon={<ReceiptTextIcon strokeWidth={1.75} />} />}
                columns={[
                    { label: 'Status', shows: 'always', cell: (row) => <Badge tone="success">{row[2]}</Badge> },
                    { label: 'Issued', isQuiet: true, cell: (row) => row[3] },
                    { label: 'Amount', isEnd: true, shows: 'medium', cell: (row) => row[4] },
                ]}
            />
        </Section>
    </SettingsFrame>
);

export default Demo;
