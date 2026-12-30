import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Badge,
    Button,
    DescriptionDetails,
    DescriptionItem,
    DescriptionList,
    DescriptionTerm,
    EntityTile,
    KeyFigure,
    KeyFigures,
    NavRail,
    PageHeader,
    RecordTable,
    Section,
    SidebarAccountMenu,
    StatDelta,
    Timeline,
    TimelineContent,
    TimelineDescription,
    TimelineIndicator,
    TimelineItem,
    TimelineTime,
    TimelineTitle,
    TopBarIconLink,
    UnderlineTabs,
    UnderlineTabsContent,
    UnderlineTabsCount,
    UnderlineTabsList,
    UnderlineTabsTrigger,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CheckIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    PencilIcon,
    PlusIcon,
    ReceiptTextIcon,
    SendIcon,
    SettingsIcon,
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

const Demo = () => {
    const fact = (term: string, value: React.ReactNode) => (
        <DescriptionItem key={term}>
            <DescriptionTerm>{term}</DescriptionTerm>
            <DescriptionDetails>{value}</DescriptionDetails>
        </DescriptionItem>
    );
    return (
        <Frame path="/customers" label="Oak and Iron" parent="Customers">
            <PageHeader
                title="Oak and Iron"
                tile={<EntityTile size="2xl" shape="square" name="Oak and Iron" />}
                status={<Badge tone="success">Active</Badge>}
                meta="priya@example.com"
                actions={
                    <>
                        <Button variant="outline">
                            <PencilIcon aria-hidden strokeWidth={1.75} />
                            Edit
                        </Button>
                        <Button>
                            <PlusIcon aria-hidden strokeWidth={1.75} />
                            Create invoice
                        </Button>
                    </>
                }
            />
            <UnderlineTabs defaultValue="overview">
                <UnderlineTabsList>
                    <UnderlineTabsTrigger value="overview">Overview</UnderlineTabsTrigger>
                    <UnderlineTabsTrigger value="invoices">
                        Invoices<UnderlineTabsCount>12</UnderlineTabsCount>
                    </UnderlineTabsTrigger>
                    <UnderlineTabsTrigger value="files">
                        Files<UnderlineTabsCount>3</UnderlineTabsCount>
                    </UnderlineTabsTrigger>
                    <UnderlineTabsTrigger value="history">History</UnderlineTabsTrigger>
                </UnderlineTabsList>
                <UnderlineTabsContent value="overview" className="flex flex-col gap-6">
                    <KeyFigures>
                        <KeyFigure name="Paid in all" value="$4,990">
                            <StatDelta trend="up">$990 this month</StatDelta>
                        </KeyFigure>
                        <KeyFigure name="Waiting" value="$990">
                            1 invoice, due 31 Mar
                        </KeyFigure>
                        <KeyFigure name="Pays after" value="6 days">
                            On average
                        </KeyFigure>
                        <KeyFigure name="Customer for" value="14 months">
                            Since 17 Jan 2025
                        </KeyFigure>
                    </KeyFigures>
                    <div className="grid gap-6 lg:grid-cols-2">
                        <Section
                            title="Details"
                            action={
                                <Button size="sm" variant="ghost">
                                    Edit
                                </Button>
                            }
                        >
                            <DescriptionList>
                                {fact('Contact', 'Priya Raman')}
                                {fact('Email', 'priya@example.com')}
                                {fact('Address', '14 Dock Street, Oslo')}
                                {fact('Tax number', 'NO 912 345 678')}
                                {fact('Pays with', 'Visa ending in 4242')}
                                {fact('Looked after by', 'Maya Lindqvist')}
                            </DescriptionList>
                        </Section>
                        <Section
                            title="Latest activity"
                            action={
                                <Button size="sm" variant="ghost">
                                    See all
                                </Button>
                            }
                            contentClassName="p-4"
                        >
                            <Timeline>
                                <TimelineItem>
                                    <TimelineIndicator tone="success">
                                        <CheckIcon strokeWidth={1.75} />
                                    </TimelineIndicator>
                                    <TimelineContent>
                                        <TimelineTitle>Invoice INV-1046 paid</TimelineTitle>
                                        <TimelineDescription>$990.00 with Visa ending in 4242</TimelineDescription>
                                        <TimelineTime>14 Mar 2026, 10:24</TimelineTime>
                                    </TimelineContent>
                                </TimelineItem>
                                <TimelineItem>
                                    <TimelineIndicator tone="brand">
                                        <BellIcon strokeWidth={1.75} />
                                    </TimelineIndicator>
                                    <TimelineContent>
                                        <TimelineTitle>Reminder sent</TimelineTitle>
                                        <TimelineDescription>Three days before the due date</TimelineDescription>
                                        <TimelineTime>11 Mar 2026, 09:00</TimelineTime>
                                    </TimelineContent>
                                </TimelineItem>
                                <TimelineItem>
                                    <TimelineIndicator>
                                        <SendIcon strokeWidth={1.75} />
                                    </TimelineIndicator>
                                    <TimelineContent>
                                        <TimelineTitle>Invoice INV-1046 sent</TimelineTitle>
                                        <TimelineDescription>By Maya Lindqvist</TimelineDescription>
                                        <TimelineTime>1 Mar 2026, 14:02</TimelineTime>
                                    </TimelineContent>
                                </TimelineItem>
                            </Timeline>
                        </Section>
                    </div>
                    <Section
                        title="Latest invoices"
                        action={
                            <Button size="sm" variant="ghost">
                                See all
                            </Button>
                        }
                    >
                        <RecordTable
                            label="Invoices"
                            heading="Invoice"
                            rows={[
                                ['INV-1051', 'Shop fittings', 'Sent', '16 Mar 2026', '$990.00'],
                                ['INV-1046', 'Shop fittings', 'Paid', '1 Mar 2026', '$990.00'],
                                ['INV-0998', 'Window signs', 'Paid', '3 Feb 2026', '$1,480.00'],
                            ]}
                            keyOf={(row) => row[0]!}
                            name={(row) => row[0]!}
                            about={(row) => row[1]}
                            href={(row) => `#${row[0]}`}
                            tile={() => (
                                <EntityTile shape="square" size="lg" icon={<ReceiptTextIcon strokeWidth={1.75} />} />
                            )}
                            columns={[
                                {
                                    label: 'Status',
                                    shows: 'always',
                                    cell: (row) => (
                                        <Badge tone={row[2] === 'Paid' ? 'success' : 'info'}>{row[2]}</Badge>
                                    ),
                                },
                                { label: 'Issued', isQuiet: true, cell: (row) => row[3] },
                                { label: 'Amount', isEnd: true, shows: 'medium', cell: (row) => row[4] },
                            ]}
                        />
                    </Section>
                </UnderlineTabsContent>
                <UnderlineTabsContent value="invoices">Invoices</UnderlineTabsContent>
                <UnderlineTabsContent value="files">Files</UnderlineTabsContent>
                <UnderlineTabsContent value="history">History</UnderlineTabsContent>
            </UnderlineTabs>
        </Frame>
    );
};

export default Demo;
