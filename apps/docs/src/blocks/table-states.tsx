import {
    Button,
    DataTable,
    EmptyState,
    EmptyStateActions,
    EmptyStateDescription,
    EmptyStateTitle,
    ListCard,
} from '@codehyve/easyui';
import { PlusIcon } from 'lucide-react';

const Demo = () => {
    const columns = [
        { id: 'name', header: 'Invoice', cell: () => '' },
        { id: 'customer', header: 'Customer', cell: () => '' },
        { id: 'amount', header: 'Amount', align: 'right' as const, cell: () => '' },
    ];
    return (
        <div className="flex flex-col gap-6">
            <ListCard aria-label="Loading">
                <DataTable data={[]} getRowId={() => ''} columns={columns} loading defaultPageSize={4} />
            </ListCard>
            <ListCard aria-label="Empty">
                <DataTable
                    data={[]}
                    getRowId={() => ''}
                    columns={columns}
                    empty={
                        <EmptyState>
                            <EmptyStateTitle>No invoices yet</EmptyStateTitle>
                            <EmptyStateDescription>
                                The first one is made when a workspace starts a paid plan.
                            </EmptyStateDescription>
                            <EmptyStateActions>
                                <Button size="sm">
                                    <PlusIcon aria-hidden strokeWidth={1.75} />
                                    Create invoice
                                </Button>
                            </EmptyStateActions>
                        </EmptyState>
                    }
                />
            </ListCard>
        </div>
    );
};

export default Demo;
