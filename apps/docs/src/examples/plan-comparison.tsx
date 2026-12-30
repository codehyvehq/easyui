import { PlanComparison } from '@codehyve/easyui';

const Demo = () => (
    <PlanComparison
        currentPlan="starter"
        plans={[
            { id: 'starter', name: 'Starter', price: '$7 a month' },
            { id: 'pro', name: 'Pro', price: '$23 a month' },
            { id: 'business', name: 'Business', price: '$79 a month' },
        ]}
        groups={[
            {
                title: 'Getting paid',
                rows: [
                    { label: 'Invoices a month', values: { starter: '100', pro: 'No limit', business: 'No limit' } },
                    { label: 'Card payments', values: { starter: true, pro: true, business: true } },
                    {
                        label: 'Reminders',
                        hint: 'Sent before and after the due date',
                        values: { pro: true, business: true },
                    },
                ],
            },
            {
                title: 'Team and safety',
                rows: [
                    { label: 'Seats', values: { starter: '1', pro: '25', business: 'No limit' } },
                    { label: 'Roles and permissions', values: { pro: true, business: true } },
                    { label: 'Audit log', values: { pro: '30 days', business: '2 years' } },
                    { label: 'Single sign-on', values: { business: true } },
                ],
            },
        ]}
    />
);

export default Demo;
