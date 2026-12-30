import * as React from 'react';
import {
    DescriptionDetails,
    DescriptionItem,
    DescriptionList,
    DescriptionTerm,
    ListCard,
    Table,
    TableBody,
    TableCell,
    TableExpandTrigger,
    TableExpandedRow,
    TableHead,
    TableHeader,
    TableRow,
} from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState<string | undefined>('INV-1048');
    return (
        <ListCard aria-label="Invoices">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-10 pr-0">
                            <span className="sr-only">Details</span>
                        </TableHead>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Issued</TableHead>
                        <TableHead numeric>Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {[
                        ['INV-1048', 'Harbor Studio', '17 Mar 2026', '$290.00'],
                        ['INV-1046', 'Oak and Iron', '14 Mar 2026', '$990.00'],
                        ['INV-1044', 'Slow Coffee', '9 Mar 2026', '$290.00'],
                    ].map(([id, name, day, amount]) => (
                        <React.Fragment key={id}>
                            <TableRow>
                                <TableCell className="pr-0">
                                    <TableExpandTrigger
                                        expanded={open === id}
                                        onClick={() => setOpen(open === id ? undefined : id)}
                                        aria-label={`Details of ${id}`}
                                    />
                                </TableCell>
                                <TableCell tone="primary">{id}</TableCell>
                                <TableCell>{name}</TableCell>
                                <TableCell tone="quiet">{day}</TableCell>
                                <TableCell numeric>{amount}</TableCell>
                            </TableRow>
                            {open === id ? (
                                <TableExpandedRow colSpan={5}>
                                    <DescriptionList layout="grid" className="grid-cols-3 sm:grid-cols-3">
                                        <DescriptionItem>
                                            <DescriptionTerm>Plan</DescriptionTerm>
                                            <DescriptionDetails>Pro, yearly</DescriptionDetails>
                                        </DescriptionItem>
                                        <DescriptionItem>
                                            <DescriptionTerm>Paid with</DescriptionTerm>
                                            <DescriptionDetails>Visa ending in 4242</DescriptionDetails>
                                        </DescriptionItem>
                                        <DescriptionItem>
                                            <DescriptionTerm>Period</DescriptionTerm>
                                            <DescriptionDetails>Mar 2026 to Mar 2027</DescriptionDetails>
                                        </DescriptionItem>
                                    </DescriptionList>
                                </TableExpandedRow>
                            ) : null}
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </ListCard>
    );
};

export default Demo;
