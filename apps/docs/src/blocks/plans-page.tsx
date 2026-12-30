import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Button,
    EntityTile,
    NavRail,
    PageHeader,
    PeriodSwitch,
    PlanCards,
    PlanComparison,
    Section,
    SettingsMenu,
    SidebarAccountMenu,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    LayersIcon,
    ReceiptTextIcon,
    SettingsIcon,
    ShieldIcon,
    UserIcon,
    UsersIcon,
} from 'lucide-react';
import { useState } from 'react';
const Frame = ({
    path,
    label,
    parent,
    nav,
    children,
}: {
    path: string;
    label: string;
    parent?: string;
    nav?: React.ReactNode;
    children: React.ReactNode;
}) => (
    <AppShell
        persist={false}
        settingsNav={nav}
        rail={
            <NavRail
                currentPath={path}
                onSearch={() => {}}
                header={
                    <SidebarAccountMenu
                        title="Harbor Studio"
                        subtitle="Pro plan"
                        mark={<EntityTile shape="square" name="Harbor Studio" decorative />}
                        user={{ name: 'Maya Lindqvist', email: 'maya@example.com' }}
                        onSignOut={() => {}}
                    />
                }
                groups={[
                    {
                        items: [
                            { href: '/', label: 'Overview', icon: GaugeIcon },
                            { href: '/messages', label: 'Messages', icon: InboxIcon },
                        ],
                    },
                    {
                        label: 'Sales',
                        items: [
                            { href: '/customers', label: 'Customers', icon: BuildingIcon },
                            { href: '/invoices', label: 'Invoices', icon: ReceiptTextIcon },
                            { href: '/payments', label: 'Payments', icon: CreditCardIcon },
                        ],
                    },
                    {
                        label: 'Workspace',
                        items: [
                            { href: '/files', label: 'Files', icon: FolderIcon },
                            { href: '/settings', label: 'Settings', icon: SettingsIcon },
                        ],
                    },
                ]}
            />
        }
        header={
            <AppHeader
                trail={[...(parent ? [{ label: parent, href: '#' }] : []), { label, href: null }]}
                actions={<TopBarIconLink href="#" label="Notifications" icon={BellIcon} count={2} />}
            />
        }
    >
        {children}
    </AppShell>
);
const SettingsFrame = ({ path, label, children }: { path: string; label: string; children: React.ReactNode }) => (
    <Frame
        path="/settings"
        label={label}
        parent="Settings"
        nav={
            <SettingsMenu
                currentPath={path}
                groups={[
                    {
                        label: 'Workspace',
                        items: [
                            { href: '/settings/general', label: 'General', icon: SettingsIcon },
                            { href: '/settings/members', label: 'Members', icon: UsersIcon },
                            { href: '/settings/billing', label: 'Billing', icon: CreditCardIcon },
                        ],
                    },
                    {
                        label: 'You',
                        items: [
                            { href: '/settings/profile', label: 'Profile', icon: UserIcon },
                            { href: '/settings/security', label: 'Security', icon: ShieldIcon },
                        ],
                    },
                ]}
            />
        }
    >
        {children}
    </Frame>
);

const Demo = () => {
    const [period, setPeriod] = useState('yearly');
    const limits = (seats: string, invoices: string, storage: string) => [
        { label: 'Seats', value: seats },
        { label: 'Invoices a month', value: invoices },
        { label: 'Storage', value: storage },
    ];
    return (
        <SettingsFrame path="/settings/billing" label="Change plan">
            <PageHeader
                title="Change plan"
                tile={<EntityTile size="2xl" shape="square" icon={<LayersIcon strokeWidth={1.75} />} />}
                description="A larger plan starts at once. A smaller one starts when this year ends."
                actions={
                    <PeriodSwitch
                        value={period}
                        onValueChange={setPeriod}
                        periods={[
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'yearly', label: 'Yearly', savings: 'Save 20%' },
                        ]}
                    />
                }
            />
            <PlanCards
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
            <Section title="Compare plans" card={false}>
                <PlanComparison
                    currentPlan="starter"
                    plans={[
                        { id: 'starter', name: 'Starter' },
                        { id: 'pro', name: 'Pro' },
                        { id: 'business', name: 'Business' },
                    ]}
                    groups={[
                        {
                            title: 'Getting paid',
                            rows: [
                                {
                                    label: 'Invoices a month',
                                    values: { starter: '100', pro: 'No limit', business: 'No limit' },
                                },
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
            </Section>
        </SettingsFrame>
    );
};

export default Demo;
