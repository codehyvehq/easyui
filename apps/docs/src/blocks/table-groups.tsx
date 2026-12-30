import * as React from 'react';
import {
    ListCard,
    Table,
    TableBody,
    TableCell,
    TableGroupRow,
    TableHead,
    TableHeader,
    TableRow,
} from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Payments by month">
        <Table density="compact">
            <TableHeader>
                <TableRow>
                    <TableHead>Payment</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Received</TableHead>
                    <TableHead numeric>Amount</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {[
                    {
                        month: 'March 2026',
                        total: '$1,309.00',
                        rows: [
                            ['PAY-311', 'Harbor Studio', '17 Mar', '$290.00'],
                            ['PAY-310', 'Oak and Iron', '14 Mar', '$990.00'],
                            ['PAY-309', 'Field Notes', '2 Mar', '$29.00'],
                        ],
                    },
                    {
                        month: 'February 2026',
                        total: '$580.00',
                        rows: [
                            ['PAY-308', 'Slow Coffee', '27 Feb', '$290.00'],
                            ['PAY-307', 'Blue Door', '11 Feb', '$290.00'],
                        ],
                    },
                ].map((group) => (
                    <React.Fragment key={group.month}>
                        <TableGroupRow
                            colSpan={4}
                            title={group.month}
                            count={group.rows.length}
                            trailing={group.total}
                        />
                        {group.rows.map(([id, name, day, amount]) => (
                            <TableRow key={id}>
                                <TableCell tone="primary">{id}</TableCell>
                                <TableCell>{name}</TableCell>
                                <TableCell tone="quiet">{day}</TableCell>
                                <TableCell numeric>{amount}</TableCell>
                            </TableRow>
                        ))}
                    </React.Fragment>
                ))}
            </TableBody>
        </Table>
    </ListCard>
);

export default Demo;
