import {
    Badge,
    Button,
    ColumnMenu,
    DataTable,
    EmptyState,
    EmptyStateDescription,
    EmptyStateTitle,
    ListCard,
    RowActionsMenu,
    SearchInput,
} from '@codehyve/easyui';
import { BanIcon, DownloadIcon, PlusIcon, SendIcon } from 'lucide-react';
import { useState } from 'react';

const Demo = () => {
    const invoices = [
        {
            id: '1',
            name: 'INV-1048',
            customer: 'Harbor Studio',
            status: 'Paid',
            tone: 'success' as const,
            issued: '17 Mar 2026',
            amount: 290,
        },
        {
            id: '2',
            name: 'INV-1047',
            customer: 'Field Notes',
            status: 'Past due',
            tone: 'warning' as const,
            issued: '16 Mar 2026',
            amount: 29,
        },
        {
            id: '3',
            name: 'INV-1046',
            customer: 'Oak and Iron',
            status: 'Paid',
            tone: 'success' as const,
            issued: '14 Mar 2026',
            amount: 990,
        },
        {
            id: '4',
            name: 'INV-1045',
            customer: 'Paper Lantern',
            status: 'Failed',
            tone: 'danger' as const,
            issued: '12 Mar 2026',
            amount: 29,
        },
        {
            id: '5',
            name: 'INV-1044',
            customer: 'Slow Coffee',
            status: 'Paid',
            tone: 'success' as const,
            issued: '9 Mar 2026',
            amount: 290,
        },
        {
            id: '6',
            name: 'INV-1043',
            customer: 'North Pier',
            status: 'Draft',
            tone: 'neutral' as const,
            issued: '8 Mar 2026',
            amount: 1240,
        },
        {
            id: '7',
            name: 'INV-1042',
            customer: 'Blue Door',
            status: 'Paid',
            tone: 'success' as const,
            issued: '2 Mar 2026',
            amount: 290,
        },
    ];
    const [hidden, setHidden] = useState<Array<string>>([]);
    const [query, setQuery] = useState('');
    const found = invoices.filter((invoice) =>
        `${invoice.name} ${invoice.customer}`.toLowerCase().includes(query.toLowerCase()),
    );
    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
                <SearchInput
                    aria-label="Search invoices"
                    placeholder="Search invoices"
                    groupClassName="w-full sm:mr-auto sm:w-64"
                    value={query}
                    onValueChange={setQuery}
                />
                <ColumnMenu
                    options={[
                        { value: 'customer', label: 'Customer' },
                        { value: 'status', label: 'Status' },
                        { value: 'issued', label: 'Issued' },
                    ]}
                    hidden={hidden}
                    onHiddenChange={setHidden}
                />
                <Button>
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Create invoice
                </Button>
            </div>
            <ListCard aria-label="Invoices">
                <DataTable
                    data={found}
                    getRowId={(invoice) => invoice.id}
                    noun="invoice"
                    selectable
                    defaultSelectedIds={['2', '4']}
                    defaultSort={{ id: 'name', direction: 'desc' }}
                    defaultPageSize={6}
                    pageSizeOptions={[6, 10, 25]}
                    hiddenColumns={hidden}
                    empty={
                        <EmptyState>
                            <EmptyStateTitle>No invoice matches</EmptyStateTitle>
                            <EmptyStateDescription>Try a number or the name of a customer.</EmptyStateDescription>
                        </EmptyState>
                    }
                    selectionActions={() => (
                        <>
                            <Button size="xs" variant="outline">
                                <SendIcon aria-hidden strokeWidth={1.75} />
                                Send again
                            </Button>
                            <Button size="xs" variant="outline">
                                <DownloadIcon aria-hidden strokeWidth={1.75} />
                                Download
                            </Button>
                        </>
                    )}
                    rowActions={(invoice) => (
                        <RowActionsMenu
                            label={`Actions for ${invoice.name}`}
                            items={[
                                { label: 'Download', icon: DownloadIcon, onSelect() {} },
                                { label: 'Send again', icon: SendIcon, onSelect() {} },
                                { label: 'Cancel…', icon: BanIcon, destructive: true, separator: true, onSelect() {} },
                            ]}
                        />
                    )}
                    columns={[
                        {
                            id: 'name',
                            header: 'Invoice',
                            tone: 'primary',
                            cell: (invoice) => invoice.name,
                            sortValue: (invoice) => invoice.name,
                        },
                        {
                            id: 'customer',
                            header: 'Customer',
                            cell: (invoice) => invoice.customer,
                            sortValue: (invoice) => invoice.customer,
                        },
                        {
                            id: 'status',
                            header: 'Status',
                            cell: (invoice) => <Badge tone={invoice.tone}>{invoice.status}</Badge>,
                        },
                        { id: 'issued', header: 'Issued', tone: 'quiet', cell: (invoice) => invoice.issued },
                        {
                            id: 'amount',
                            header: 'Amount',
                            align: 'right',
                            cell: (invoice) => `$${invoice.amount.toLocaleString('en-US')}.00`,
                            sortValue: (invoice) => invoice.amount,
                        },
                    ]}
                />
            </ListCard>
        </div>
    );
};

export default Demo;
