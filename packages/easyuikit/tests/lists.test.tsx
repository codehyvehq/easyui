import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';

import {
    DataTable,
    type DataTableColumn,
    FilterTags,
    getPaginationRange,
    LineChart,
    SortTags,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '../src/index.js';

interface Invoice {
    id: string;
    name: string;
    amount: number;
}

const invoices: Array<Invoice> = [
    { id: '1', name: 'INV-2', amount: 290 },
    { id: '2', name: 'INV-1', amount: 29 },
];

const columns: Array<DataTableColumn<Invoice>> = [
    { id: 'name', header: 'Number', cell: (invoice) => invoice.name },
    { id: 'amount', header: 'Amount', cell: (invoice) => invoice.amount },
];

test('a table shows a row for each record under its column names', () => {
    render(<DataTable columns={columns} data={invoices} getRowId={(invoice) => invoice.id} />);
    expect(screen.getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual(['Number', 'Amount']);
    expect(within(screen.getByRole('row', { name: /INV-1/ })).getByText('29')).toBeInTheDocument();
});

test('a filter that is on can be taken off by itself or with the rest', async () => {
    const onRemove = vi.fn();
    const onClear = vi.fn();
    render(
        <FilterTags
            onClear={onClear}
            filters={[
                { label: 'Status: Paid', onRemove },
                { label: 'Plan: Pro', onRemove: () => {} },
            ]}
        />,
    );
    await userEvent.click(screen.getByRole('button', { name: /Status/ }));
    expect(onRemove).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole('button', { name: /clear/i }));
    expect(onClear).toHaveBeenCalledOnce();
});

test('pressing a sort chip turns its order around', async () => {
    function List() {
        const [value, setValue] = useState(['name']);
        const options = [{ value: 'name', label: 'Name', up: 'A to Z', down: 'Z to A' }];
        return <SortTags value={value} options={options} onValueChange={setValue} />;
    }
    render(<List />);
    await userEvent.click(screen.getByText(/A to Z/));
    expect(screen.getByText(/Z to A/)).toBeInTheDocument();
});

test('long page ranges are cut around the current page', () => {
    expect(getPaginationRange(5, 10)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
    expect(getPaginationRange(1, 3)).toEqual([1, 2, 3]);
});

test('arrow keys move between tabs', async () => {
    render(
        <Tabs defaultValue="overview">
            <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="members">Members</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">The last 30 days.</TabsContent>
            <TabsContent value="members">12 people can sign in.</TabsContent>
        </Tabs>,
    );
    await userEvent.click(screen.getByRole('tab', { name: 'Overview' }));
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('12 people can sign in.')).toBeVisible();
});

test('a chart says its values to a screen reader', () => {
    render(
        <LineChart
            label="New workspaces by month"
            labels={['Jan', 'Feb']}
            series={[{ name: 'New', values: [156, 171] }]}
        />,
    );
    const table = screen.getByRole('table', { name: 'New workspaces by month' });
    expect(within(table).getByText('171')).toBeInTheDocument();
});
