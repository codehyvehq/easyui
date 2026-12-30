import {
    BrandLogo,
    Button,
    CtaBand,
    EntityTile,
    FeatureCard,
    KeyFigure,
    KeyFigures,
    LineChart,
    List,
    ListItem,
    ListItemContent,
    ListItemDescription,
    ListItemLeading,
    ListItemTitle,
    ListItemTrailing,
    MarketingSection,
    PeriodSwitch,
    PlanCards,
    Section,
    SiteFooter,
    SiteHeader,
    StatDelta,
} from '@codehyve/easyui';
import { BellIcon, CreditCardIcon, ReceiptTextIcon, ShieldIcon, UsersIcon, WebhookIcon } from 'lucide-react';
import { useState } from 'react';

const Demo = () => {
    const [period, setPeriod] = useState('yearly');
    const limits = (seats: string, invoices: string, storage: string) => [
        { label: 'Seats', value: seats },
        { label: 'Invoices a month', value: invoices },
        { label: 'Storage', value: storage },
    ];
    const payment = (name: string, about: string, amount: string) => (
        <ListItem key={name}>
            <ListItemLeading>
                <EntityTile shape="square" size="lg" name={name} />
            </ListItemLeading>
            <ListItemContent>
                <ListItemTitle>{name}</ListItemTitle>
                <ListItemDescription>{about}</ListItemDescription>
            </ListItemContent>
            <ListItemTrailing className="text-description font-medium text-ink tabular-nums">{amount}</ListItemTrailing>
        </ListItem>
    );
    return (
        <div className="bg-surface">
            <SiteHeader
                homeHref="#"
                homeLabel="Easy, home"
                brand={<BrandLogo name="Easy" />}
                links={[
                    { label: 'Features', href: '#features' },
                    { label: 'Pricing', href: '#pricing' },
                    { label: 'Blog', href: '#blog' },
                ]}
                secondaryActions={<Button variant="ghost">Sign in</Button>}
                primaryAction={<Button>Start free</Button>}
            />
            <MarketingSection
                reveal={false}
                grid
                align="center"
                titleAs="h1"
                title="Know who owes you, and get paid sooner"
                lead="Invoices, reminders and payments in one calm place, for you and your whole team."
            >
                <div className="flex flex-col items-center gap-3">
                    <div className="flex flex-wrap justify-center gap-3">
                        <Button size="xl">Start free</Button>
                        <Button size="xl" variant="outline">
                            See pricing
                        </Button>
                    </div>
                    <p className="text-description text-ink-3">Free for 14 days. No card needed.</p>
                </div>
                <div
                    aria-hidden
                    inert
                    className="mx-auto mt-16 flex max-w-4xl flex-col gap-6 rounded-panel border border-line bg-canvas p-6 text-left shadow-lg"
                >
                    <KeyFigures>
                        <KeyFigure name="Received" value="$48,290">
                            <StatDelta trend="up">12% more than before</StatDelta>
                        </KeyFigure>
                        <KeyFigure name="Waiting" value="$9,140">
                            14 invoices
                        </KeyFigure>
                        <KeyFigure name="Past due" value="$2,310">
                            <StatDelta trend="down" sentiment="positive">
                                3 fewer than before
                            </StatDelta>
                        </KeyFigure>
                        <KeyFigure name="Customers" value="1,284">
                            <StatDelta trend="up">41 new</StatDelta>
                        </KeyFigure>
                    </KeyFigures>
                    <div className="grid gap-6 md:grid-cols-2">
                        <Section title="Received by month" contentClassName="p-4">
                            <LineChart
                                area
                                height={148}
                                label="Received by month"
                                labels={['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']}
                                series={[{ name: 'Received', values: [31, 34, 33, 39, 43, 48] }]}
                            />
                        </Section>
                        <Section title="Latest payments">
                            <List>
                                {payment('Harbor Goods', 'INV-1048 · Visa', '$290.00')}
                                {payment('Field Notes', 'INV-1047 · Bank transfer', '$1,029.00')}
                                {payment('Slow Coffee', 'INV-1044 · Mastercard', '$290.00')}
                            </List>
                        </Section>
                    </div>
                </div>
            </MarketingSection>
            <MarketingSection
                id="features"
                reveal={false}
                tone="sunken"
                title="What you get"
                lead="It all works on the first day."
            >
                <div className="grid gap-4 md:grid-cols-3">
                    <FeatureCard icon={ReceiptTextIcon} title="Invoices">
                        Make one in a minute, in your own colors, and send it from your own address.
                    </FeatureCard>
                    <FeatureCard icon={BellIcon} title="Reminders">
                        They go out before and after the due date, until an invoice is paid.
                    </FeatureCard>
                    <FeatureCard icon={CreditCardIcon} title="Payments">
                        Customers pay by card or bank from the invoice itself.
                    </FeatureCard>
                    <FeatureCard icon={UsersIcon} title="Members and roles">
                        Decide who sees what, down to one person.
                    </FeatureCard>
                    <FeatureCard icon={ShieldIcon} title="Audit log">
                        Every change, with who made it and when.
                    </FeatureCard>
                    <FeatureCard icon={WebhookIcon} title="Integrations">
                        Tell your other tools when something is paid.
                    </FeatureCard>
                </div>
            </MarketingSection>
            <MarketingSection
                id="pricing"
                reveal={false}
                align="center"
                title="One price for the whole team"
                lead="Change or cancel at any time."
            >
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
                        renderAction={(plan) => (
                            <Button variant={plan.featured ? 'default' : 'outline'}>Start with {plan.name}</Button>
                        )}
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
            </MarketingSection>
            <CtaBand title="Send your first invoice today" actions={<Button size="xl">Start free</Button>}>
                Free for 14 days. No card needed.
            </CtaBand>
            <SiteFooter
                brand={<BrandLogo name="Easy" />}
                description="Everything a small team needs to get paid."
                groups={[
                    {
                        title: 'Product',
                        links: [
                            { label: 'Features', href: '#features' },
                            { label: 'Pricing', href: '#pricing' },
                        ],
                    },
                    {
                        title: 'Legal',
                        links: [
                            { label: 'Terms', href: '#' },
                            { label: 'Privacy', href: '#' },
                        ],
                    },
                ]}
                legal="© 2026 Easy"
            />
        </div>
    );
};

export default Demo;
