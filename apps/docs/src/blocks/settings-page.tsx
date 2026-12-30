import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Button,
    CardActions,
    Combobox,
    EntityTile,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    FileField,
    Input,
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
    NavRail,
    PageHeader,
    SettingsCard,
    SettingsMenu,
    SidebarAccountMenu,
    ToggleRow,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    ReceiptTextIcon,
    SettingsIcon,
    ShieldIcon,
    TrashIcon,
    UserIcon,
    UsersIcon,
} from 'lucide-react';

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

const Demo = () => (
    <SettingsFrame path="/settings/general" label="General">
        <PageHeader
            title="General"
            tile={<EntityTile size="2xl" shape="square" icon={<SettingsIcon strokeWidth={1.75} />} />}
            description="The name of the workspace, how it writes dates and money, and what it sends."
        />
        <SettingsCard
            headingOutside
            title="Workspace"
            description="Shown on invoices and in invitations."
            onSubmit={(event) => event.preventDefault()}
            footer={<CardActions dirty busy={false} saved={false} onDiscard={() => {}} />}
        >
            <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                        <FieldLabel>Name</FieldLabel>
                        <FieldControl>
                            <Input defaultValue="Harbor Studio" />
                        </FieldControl>
                    </Field>
                    <Field>
                        <FieldLabel>Address</FieldLabel>
                        <InputGroup>
                            <InputGroupAddon>
                                <InputGroupText>easy.example/</InputGroupText>
                            </InputGroupAddon>
                            <FieldControl>
                                <InputGroupInput defaultValue="harbor-studio" />
                            </FieldControl>
                        </InputGroup>
                    </Field>
                    <Field>
                        <FieldLabel>Language</FieldLabel>
                        <FieldControl>
                            <Combobox
                                defaultValue="en"
                                options={[
                                    { value: 'en', label: 'English' },
                                    { value: 'no', label: 'Norwegian' },
                                ]}
                            />
                        </FieldControl>
                    </Field>
                    <Field>
                        <FieldLabel>Currency</FieldLabel>
                        <FieldControl>
                            <Combobox
                                defaultValue="usd"
                                options={[
                                    { value: 'usd', label: 'US dollar' },
                                    { value: 'eur', label: 'Euro' },
                                ]}
                            />
                        </FieldControl>
                    </Field>
                </div>
                <Field>
                    <FieldLabel>Logo</FieldLabel>
                    <FileField
                        status="uploaded"
                        label="Logo"
                        file={{ name: 'harbor-logo.svg', size: 48200 }}
                        onSelect={() => {}}
                        onRemove={() => {}}
                    />
                </Field>
            </FieldGroup>
        </SettingsCard>
        <SettingsCard headingOutside title="Emails" description="Sent to the owner and the admins.">
            <ToggleRow label="Payment failed" description="When a card is declined or expires." defaultChecked />
            <ToggleRow label="Invoice past due" description="On the day after the due date." defaultChecked />
            <ToggleRow label="Weekly summary" description="New customers and revenue, every Monday." />
        </SettingsCard>
        <SettingsCard
            headingOutside
            danger
            title="Delete workspace"
            description="Its members, invoices and files go with it."
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-description text-ink-2">12 members lose access at once. This cannot be undone.</p>
                <Button variant="destructive-outline">
                    <TrashIcon aria-hidden strokeWidth={1.75} />
                    Delete workspace…
                </Button>
            </div>
        </SettingsCard>
    </SettingsFrame>
);

export default Demo;
