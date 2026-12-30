import { MessageThread } from '@codehyve/easyui';

const Demo = () => (
    <MessageThread
        label="Question about an invoice"
        messages={[
            {
                id: '1',
                author: 'Tom Okafor',
                about: 'tom@example.com',
                time: '09:12',
                body: 'We were billed twice in March. Can you look at INV-1041?',
            },
            {
                id: '2',
                author: 'Maya Lindqvist',
                about: 'Support',
                time: '09:40',
                isOurs: true,
                body: 'You are right, and I am sorry. I have refunded the second payment. It arrives in three to five days.',
            },
            { id: '3', author: 'Tom Okafor', time: '09:44', body: 'Thank you, that was quick.' },
        ]}
    />
);

export default Demo;
