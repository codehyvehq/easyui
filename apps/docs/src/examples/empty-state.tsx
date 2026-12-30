import {
    Button,
    EmptyState,
    EmptyStateActions,
    EmptyStateDescription,
    EmptyStateMedia,
    EmptyStateTitle,
    ListCard,
} from '@codehyve/easyui';
import { PlusIcon, ReceiptTextIcon } from 'lucide-react';

const Demo = () => (
    <ListCard aria-label="Invoices">
        <EmptyState>
            <EmptyStateMedia>
                <ReceiptTextIcon strokeWidth={1.75} />
            </EmptyStateMedia>
            <EmptyStateTitle>No invoices yet</EmptyStateTitle>
            <EmptyStateDescription>The first one is made when a workspace starts a paid plan.</EmptyStateDescription>
            <EmptyStateActions>
                <Button size="sm">
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Create invoice
                </Button>
            </EmptyStateActions>
        </EmptyState>
    </ListCard>
);

export default Demo;
