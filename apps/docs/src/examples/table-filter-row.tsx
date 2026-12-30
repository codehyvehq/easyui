import {
    Badge,
    Combobox,
    DataTable,
    EmptyState,
    EmptyStateDescription,
    EmptyStateTitle,
    FilterMenu,
    FilterPart,
    ListCard,
    SearchInput,
} from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const invoices = [
        { name: 'INV-1048', customer: 'Harbor Studio', status: 'Paid', plan: 'Pro', amount: 290 },
        { name: 'INV-1047', customer: 'Field Notes', status: 'Past due', plan: 'Starter', amount: 29 },
        { name: 'INV-1046', customer: 'Oak and Iron', status: 'Paid', plan: 'Business', amount: 990 },
        { name: 'INV-1044', customer: 'Slow Coffee', status: 'Paid', plan: 'Pro', amount: 290 },
        { name: 'INV-1042', customer: 'Blue Door', status: 'Paid', plan: 'Pro', amount: 290 },
    ];
    const [status, setStatus] = useState('Paid');
    const [plan, setPlan] = useState('Pro');
    const found = invoices.filter(
        (invoice) => (!status || invoice.status === status) && (!plan || invoice.plan === plan),
    );
    const options = (values: Array<string>) => values.map((value) => ({ value, label: value }));
    return (
        <div className="@container flex flex-col gap-3">
            <div className="flex items-center gap-2">
                <SearchInput aria-label="Search invoices" placeholder="Search invoices" groupClassName="mr-auto w-64" />
                <FilterMenu count={[status, plan].filter(Boolean).length}>
                    <FilterPart label="Status">
                        <Combobox
                            aria-label="Status"
                            value={status}
                            onValueChange={setStatus}
                            options={options(['Paid', 'Past due'])}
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
            </div>
            <ListCard aria-label="Invoices">
                <DataTable
                    data={found}
                    getRowId={(invoice) => invoice.name}
                    noun="invoice"
                    filters={[
                        ...(status ? [{ label: `Status: ${status}`, onRemove: () => setStatus('') }] : []),
                        ...(plan ? [{ label: `Plan: ${plan}`, onRemove: () => setPlan('') }] : []),
                    ]}
                    filterSummary={`${found.length} of ${invoices.length} invoices`}
                    empty={
                        <EmptyState>
                            <EmptyStateTitle>No invoice matches</EmptyStateTitle>
                            <EmptyStateDescription>Take a filter off to see more.</EmptyStateDescription>
                        </EmptyState>
                    }
                    columns={[
                        {
                            id: 'name',
                            header: 'Invoice',
                            tone: 'primary',
                            cell: (invoice) => invoice.name,
                            sortValue: (invoice) => invoice.name,
                        },
                        { id: 'customer', header: 'Customer', cell: (invoice) => invoice.customer },
                        { id: 'plan', header: 'Plan', cell: (invoice) => invoice.plan },
                        {
                            id: 'status',
                            header: 'Status',
                            cell: (invoice) => (
                                <Badge tone={invoice.status === 'Paid' ? 'success' : 'warning'}>{invoice.status}</Badge>
                            ),
                        },
                        {
                            id: 'amount',
                            header: 'Amount',
                            align: 'right',
                            cell: (invoice) => `$${invoice.amount}.00`,
                            sortValue: (invoice) => invoice.amount,
                        },
                    ]}
                />
            </ListCard>
        </div>
    );
};

export default Demo;
