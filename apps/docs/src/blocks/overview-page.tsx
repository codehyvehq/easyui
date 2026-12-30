import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Button,
    EntityTile,
    KeyFigure,
    KeyFigures,
    LineChart,
    List,
    ListItem,
    ListItemContent,
    ListItemDescription,
    ListItemLeading,
    ListItemTitle,
    ListItemTrailing,
    NavRail,
    PageHeader,
    Section,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SidebarAccountMenu,
    Sparkline,
    StatDelta,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    ClockIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    MailIcon,
    PlusIcon,
    ReceiptTextIcon,
    SettingsIcon,
} from 'lucide-react';
import { useState } from 'react';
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
    const [period, setPeriod] = useState('30');
    const row = (name: string, about: string, end: React.ReactNode, tile: React.ReactNode) => (
        <ListItem key={name}>
            <ListItemLeading>{tile}</ListItemLeading>
            <ListItemContent>
                <ListItemTitle>{name}</ListItemTitle>
                <ListItemDescription>{about}</ListItemDescription>
            </ListItemContent>
            <ListItemTrailing className="text-description tabular-nums">{end}</ListItemTrailing>
        </ListItem>
    );
    const figure = (name: string, value: string, delta: React.ReactNode, values: Array<number>) => (
        <KeyFigure
            name={name}
            href={`#${name}`}
            value={
                <span className="flex items-end justify-between gap-3">
                    {value}
                    <Sparkline values={values} className="max-sm:hidden" />
                </span>
            }
        >
            {delta}
        </KeyFigure>
    );
    const all = (
        <Button size="sm" variant="ghost">
            See all
        </Button>
    );
    return (
        <Frame path="/" label="Overview">
            <PageHeader
                title="Overview"
                tile={<EntityTile size="2xl" shape="square" icon={<GaugeIcon strokeWidth={1.75} />} />}
                description="How the business is doing, and what needs you."
                actions={
                    <>
                        <Select value={period} onValueChange={setPeriod}>
                            <SelectTrigger aria-label="Period" className="w-36">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="7">Last 7 days</SelectItem>
                                <SelectItem value="30">Last 30 days</SelectItem>
                                <SelectItem value="365">Last 12 months</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button>
                            <PlusIcon aria-hidden strokeWidth={1.75} />
                            Create invoice
                        </Button>
                    </>
                }
            />
            <KeyFigures>
                {figure(
                    'Received',
                    '$48,290',
                    <StatDelta trend="up">12% more than before</StatDelta>,
                    [31, 34, 33, 39, 43, 48],
                )}
                {figure('Waiting', '$9,140', '14 invoices', [12, 9, 11, 8, 10, 9])}
                {figure(
                    'Past due',
                    '$2,310',
                    <StatDelta trend="down" sentiment="positive">
                        3 fewer than before
                    </StatDelta>,
                    [6, 7, 5, 5, 4, 2],
                )}
                {figure(
                    'Customers',
                    '1,284',
                    <StatDelta trend="up">41 new</StatDelta>,
                    [980, 1040, 1102, 1160, 1243, 1284],
                )}
            </KeyFigures>
            <div className="grid gap-6 lg:grid-cols-3">
                <Section className="lg:col-span-2" title="Received by month" contentClassName="p-4">
                    <LineChart
                        area
                        height={176}
                        label="Received by month, in thousands of dollars"
                        labels={['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']}
                        series={[
                            { name: 'This year', values: [31, 34, 33, 39, 43, 48] },
                            { name: 'The year before', values: [22, 25, 27, 26, 30, 33] },
                        ]}
                    />
                </Section>
                <Section title="Needs attention" action={all}>
                    <List>
                        {row(
                            'Payment refused',
                            'Oak and Iron · $290.00',
                            '2h',
                            <EntityTile
                                shape="square"
                                size="lg"
                                className="bg-danger-bg text-danger-ink"
                                icon={<CreditCardIcon strokeWidth={1.75} />}
                            />,
                        )}
                        {row(
                            '30 days past due',
                            'Paper Lantern · $1,240.00',
                            '1d',
                            <EntityTile
                                shape="square"
                                size="lg"
                                className="bg-warning-bg text-warning-ink"
                                icon={<ClockIcon strokeWidth={1.75} />}
                            />,
                        )}
                        {row(
                            'Question on INV-1042',
                            'Tom Okafor · Slow Coffee',
                            '1d',
                            <EntityTile
                                shape="square"
                                size="lg"
                                className="bg-brand-bg text-brand-deep"
                                icon={<MailIcon strokeWidth={1.75} />}
                            />,
                        )}
                        {row(
                            'Card expires soon',
                            'Blue Door · Visa 4242',
                            '2d',
                            <EntityTile
                                shape="square"
                                size="lg"
                                className="bg-warning-bg text-warning-ink"
                                icon={<CreditCardIcon strokeWidth={1.75} />}
                            />,
                        )}
                    </List>
                </Section>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <Section title="Latest payments" action={all}>
                    <List>
                        {[
                            ['Harbor Goods', 'INV-1048 · Visa', '$290.00'],
                            ['Field Notes', 'INV-1047 · Bank transfer', '$1,029.00'],
                            ['Slow Coffee', 'INV-1044 · Mastercard', '$290.00'],
                            ['North Pier', 'INV-1043 · Visa', '$1,240.00'],
                        ].map(([name, about, amount]) =>
                            row(
                                name!,
                                about!,
                                <span className="font-medium text-ink">{amount}</span>,
                                <EntityTile shape="square" size="lg" name={name} />,
                            ),
                        )}
                    </List>
                </Section>
                <Section title="New customers" action={all}>
                    <List>
                        {[
                            ['Paper Lantern', 'Ana Costa · Pro', 'Today'],
                            ['Oak and Iron', 'Priya Raman · Business', 'Today'],
                            ['Blue Door', 'Lena Fischer · Starter', 'Yesterday'],
                            ['Quiet Press', 'Omar Haddad · Pro', 'Yesterday'],
                        ].map(([name, about, at]) =>
                            row(name!, about!, at, <EntityTile shape="square" size="lg" name={name} />),
                        )}
                    </List>
                </Section>
            </div>
        </Frame>
    );
};

export default Demo;
