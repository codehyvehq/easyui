import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Badge,
    Button,
    Combobox,
    DateRangePicker,
    EmptyState,
    EmptyStateDescription,
    EmptyStateTitle,
    EntityTile,
    FilterMenu,
    FilterPart,
    ListCard,
    NavRail,
    PageHeader,
    Pager,
    RecordTable,
    SearchInput,
    SidebarAccountMenu,
    SortMenu,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CreditCardIcon,
    DownloadIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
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
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('Active');
    const [plan, setPlan] = useState('');
    const [sort, setSort] = useState(['-since']);
    const customers = [
        ['Paper Lantern', 'Ana Costa', 'Pro', 'Active', '$1,240.00', '17 Mar 2026'],
        ['Oak and Iron', 'Priya Raman', 'Business', 'Active', '$4,990.00', '17 Mar 2026'],
        ['Blue Door', 'Lena Fischer', 'Starter', 'Trial', '$0.00', '16 Mar 2026'],
        ['Quiet Press', 'Omar Haddad', 'Pro', 'Active', '$290.00', '16 Mar 2026'],
        ['Field Notes', 'Jonas Weber', 'Starter', 'Active', '$1,029.00', '12 Mar 2026'],
        ['Slow Coffee', 'Tom Okafor', 'Pro', 'Past due', '$580.00', '9 Mar 2026'],
        ['North Pier', 'Ida Berg', 'Business', 'Active', '$9,920.00', '2 Mar 2026'],
        ['Harbor Goods', 'Sam Osei', 'Pro', 'Active', '$870.00', '28 Feb 2026'],
    ];
    const found = customers.filter(
        (row) =>
            (!status || row[3] === status) &&
            (!plan || row[2] === plan) &&
            `${row[0]} ${row[1]}`.toLowerCase().includes(query.toLowerCase()),
    );
    const options = (values: Array<string>) => values.map((value) => ({ value, label: value }));
    const tones = { Active: 'success', Trial: 'info', 'Past due': 'warning' } as const;
    return (
        <Frame path="/customers" label="Customers">
            <PageHeader
                title="Customers"
                tile={<EntityTile size="2xl" shape="square" icon={<BuildingIcon strokeWidth={1.75} />} />}
                description="Everyone you send invoices to, and what they have paid."
                actions={
                    <>
                        <Button variant="outline">
                            <DownloadIcon aria-hidden strokeWidth={1.75} />
                            Export
                        </Button>
                        <Button>
                            <PlusIcon aria-hidden strokeWidth={1.75} />
                            Add customer
                        </Button>
                    </>
                }
            />
            <div className="@container flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    <SearchInput
                        aria-label="Search customers"
                        placeholder="Search customers"
                        groupClassName="w-full sm:mr-auto sm:w-72"
                        value={query}
                        onValueChange={setQuery}
                    />
                    <DateRangePicker aria-label="Added" placeholder="Any time" className="w-40" />
                    <FilterMenu count={[status, plan].filter(Boolean).length}>
                        <FilterPart label="Status">
                            <Combobox
                                aria-label="Status"
                                value={status}
                                onValueChange={setStatus}
                                options={options(['Active', 'Trial', 'Past due'])}
                            />
                        </FilterPart>
                        <FilterPart label="Plan">
                            <Combobox
                                aria-label="Plan"
                                value={plan}
                                onValueChange={setPlan}
                                options={options(['Starter', 'Pro', 'Business'])}
                            />
                        </FilterPart>
                    </FilterMenu>
                    <SortMenu
                        value={sort}
                        onValueChange={setSort}
                        options={[
                            { value: 'name', label: 'Name', up: 'A to Z', down: 'Z to A' },
                            {
                                value: 'since',
                                label: 'Added',
                                up: 'oldest first',
                                down: 'newest first',
                                startsDown: true,
                            },
                        ]}
                    />
                </div>
                <ListCard
                    aria-label="Customers"
                    footer={
                        <Pager
                            page={1}
                            pageSize={10}
                            total={found.length}
                            noun="customer"
                            onPageChange={() => {}}
                            pageSizeOptions={[10, 25, 50]}
                            onPageSizeChange={() => {}}
                        />
                    }
                >
                    <RecordTable
                        label="Customers"
                        heading="Customer"
                        rows={found}
                        keyOf={(row) => row[0]!}
                        name={(row) => row[0]!}
                        about={(row) => row[1]}
                        href={(row) => `#${row[0]}`}
                        tile={(row) => <EntityTile shape="square" size="lg" name={row[0]} />}
                        filters={[
                            ...(status ? [{ label: `Status: ${status}`, onRemove: () => setStatus('') }] : []),
                            ...(plan ? [{ label: `Plan: ${plan}`, onRemove: () => setPlan('') }] : []),
                        ]}
                        filterSummary={`${found.length} of ${customers.length} customers`}
                        empty={
                            <EmptyState>
                                <EmptyStateTitle>No customer matches</EmptyStateTitle>
                                <EmptyStateDescription>
                                    Take a filter off, or search for something shorter.
                                </EmptyStateDescription>
                            </EmptyState>
                        }
                        columns={[
                            {
                                label: 'Status',
                                shows: 'always',
                                cell: (row) => <Badge tone={tones[row[3] as keyof typeof tones]}>{row[3]}</Badge>,
                            },
                            { label: 'Plan', cell: (row) => row[2] },
                            { label: 'Paid', isEnd: true, cell: (row) => row[4] },
                            { label: 'Added', isEnd: true, isQuiet: true, cell: (row) => row[5] },
                        ]}
                    />
                </ListCard>
            </div>
        </Frame>
    );
};

export default Demo;
