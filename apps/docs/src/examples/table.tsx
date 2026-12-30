import {
    Badge,
    ListCard,
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Invoices">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead numeric>Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {[
                    ['INV-1042', 'Harbor Studio', 'Paid', 'success', '$290.00'],
                    ['INV-1041', 'Field Notes', 'Past due', 'warning', '$29.00'],
                    ['INV-1040', 'Oak and Iron', 'Paid', 'success', '$990.00'],
                ].map(([id, name, status, tone, amount]) => (
                    <TableRow key={id}>
                        <TableCell tone="primary">{id}</TableCell>
                        <TableCell>{name}</TableCell>
                        <TableCell>
                            <Badge tone={tone as 'success'}>{status}</Badge>
                        </TableCell>
                        <TableCell numeric>{amount}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3}>Total</TableCell>
                    <TableCell numeric>$1,309.00</TableCell>
                </TableRow>
            </TableFooter>
        </Table>
    </ListCard>
);

export default Demo;
