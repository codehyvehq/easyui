import { PrintDocument } from '@codehyve/easyui';

const Demo = () => (
    <PrintDocument
        onScreen
        documents={[
            {
                letterhead: {
                    name: 'Harbor Studio',
                    address: '12 Quay Street, Gothenburg',
                    phone: null,
                    email: 'accounts@example.com',
                    logo_url: null,
                },
                title: 'Invoice',
                number: 'INV-1042',
                date: '2026-03-17',
                due_date: '2026-03-31',
                party: { name: 'Field Notes', address: '4 Mill Lane, Leeds', phone: null, tin: null, bin: null },
                columns: [
                    { label: 'Item', numeric: false },
                    { label: 'Seats', numeric: true },
                    { label: 'Amount', numeric: true },
                ],
                rows: [['Pro plan, March 2026 to March 2027', '10', '$290.00']],
                totals: [
                    { label: 'Subtotal', amount: '$290.00', strong: false },
                    { label: 'Total', amount: '$290.00', strong: true },
                ],
                amount_in_words: '',
                notes: 'Paid with Visa ending in 4242.',
                terms: null,
                sections: null,
                signatures: null,
                witnesses: null,
                qr_svg: null,
                lang: 'en',
            },
        ]}
    />
);

export default Demo;
