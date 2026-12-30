import { Button, PeriodSwitch, PlanCards } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [period, setPeriod] = useState('yearly');
    const limits = (seats: string, invoices: string, storage: string) => [
        { label: 'Seats', value: seats },
        { label: 'Invoices a month', value: invoices },
        { label: 'Storage', value: storage },
    ];
    return (
        <div className="flex flex-col items-center gap-6">
            <PeriodSwitch
                value={period}
                onValueChange={setPeriod}
                periods={[
                    { value: 'monthly', label: 'Monthly' },
                    { value: 'yearly', label: 'Yearly', savings: 'Save 20%' },
                ]}
            />
            <PlanCards
                className="w-full"
                period={period}
                currentPlan="starter"
                renderAction={(plan) =>
                    plan.id === 'starter' ? (
                        <Button variant="outline" disabled>
                            Your plan
                        </Button>
                    ) : (
                        <Button variant={plan.featured ? 'default' : 'outline'}>Upgrade to {plan.name}</Button>
                    )
                }
                plans={[
                    {
                        id: 'starter',
                        name: 'Starter',
                        description: 'For one person who sends a few invoices.',
                        prices: {
                            monthly: { amount: '$9', suffix: 'a month', note: 'Billed every month' },
                            yearly: { amount: '$7', suffix: 'a month', note: '$84 billed every year' },
                        },
                        limits: limits('1', '100', '5 GB'),
                        featuresTitle: 'What is in it',
                        features: ['Invoices and receipts', 'Card payments', 'Help by email'],
                    },
                    {
                        id: 'pro',
                        name: 'Pro',
                        featured: true,
                        description: 'For a team that works on them together.',
                        prices: {
                            monthly: { amount: '$29', suffix: 'a month', note: 'Billed every month' },
                            yearly: { amount: '$23', suffix: 'a month', note: '$276 billed every year' },
                        },
                        limits: limits('25', 'No limit', '50 GB'),
                        featuresTitle: 'Everything in Starter, and',
                        features: [
                            'Reminders that send themselves',
                            'Roles and permissions',
                            'Your own colors and address',
                        ],
                    },
                    {
                        id: 'business',
                        name: 'Business',
                        description: 'For several teams and those who check on them.',
                        prices: {
                            monthly: { amount: '$99', suffix: 'a month', note: 'Billed every month' },
                            yearly: { amount: '$79', suffix: 'a month', note: '$948 billed every year' },
                        },
                        limits: limits('No limit', 'No limit', '1 TB'),
                        featuresTitle: 'Everything in Pro, and',
                        features: ['Single sign-on', 'Audit log', 'An answer within four hours'],
                    },
                ]}
            />
        </div>
    );
};

export default Demo;
