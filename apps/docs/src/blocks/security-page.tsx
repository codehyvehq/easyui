import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Badge,
    Button,
    EntityTile,
    GoogleMark,
    List,
    ListItem,
    ListItemContent,
    ListItemDescription,
    ListItemLeading,
    ListItemTitle,
    ListItemTrailing,
    NavRail,
    PageHeader,
    Section,
    SessionList,
    SettingsMenu,
    SidebarAccountMenu,
    TopBarIconLink,
} from '@codehyve/easyui';
import {
    BellIcon,
    BuildingIcon,
    CopyIcon,
    CreditCardIcon,
    FolderIcon,
    GaugeIcon,
    InboxIcon,
    KeyIcon,
    LockIcon,
    LogOutIcon,
    PhoneIcon,
    ReceiptTextIcon,
    SettingsIcon,
    ShieldIcon,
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

const Demo = () => {
    const line = (
        icon: React.ReactNode,
        title: string,
        badge: React.ReactNode,
        about: string,
        action: React.ReactNode,
    ) => (
        <ListItem>
            <ListItemLeading>
                <EntityTile shape="square" size="lg" icon={icon} />
            </ListItemLeading>
            <ListItemContent>
                <ListItemTitle>
                    <span className="flex items-center gap-2">
                        {title}
                        {badge}
                    </span>
                </ListItemTitle>
                <ListItemDescription>{about}</ListItemDescription>
            </ListItemContent>
            <ListItemTrailing>{action}</ListItemTrailing>
        </ListItem>
    );
    return (
        <SettingsFrame path="/settings/security" label="Security">
            <PageHeader
                title="Security"
                tile={<EntityTile size="2xl" shape="square" icon={<ShieldIcon strokeWidth={1.75} />} />}
                description="How you sign in, and where you are signed in now."
            />
            <Section title="Signing in">
                <List>
                    {line(
                        <LockIcon strokeWidth={1.75} />,
                        'Password',
                        null,
                        'Changed on 12 Jan 2026',
                        <Button size="sm" variant="outline">
                            Change…
                        </Button>,
                    )}
                    {line(
                        <KeyIcon strokeWidth={1.75} />,
                        'Passkeys',
                        null,
                        'Sign in with your face, your finger or your screen lock',
                        <Button size="sm" variant="outline">
                            Add…
                        </Button>,
                    )}
                    {line(
                        <GoogleMark />,
                        'Google',
                        <Badge tone="success" size="sm">
                            Connected
                        </Badge>,
                        'maya@example.com',
                        <Button size="sm" variant="outline">
                            Disconnect…
                        </Button>,
                    )}
                </List>
            </Section>
            <Section title="Two-factor sign-in">
                <List>
                    {line(
                        <PhoneIcon strokeWidth={1.75} />,
                        'Authenticator app',
                        <Badge tone="success" size="sm">
                            On
                        </Badge>,
                        'Since 3 Feb 2026',
                        <Button size="sm" variant="outline">
                            Turn off…
                        </Button>,
                    )}
                    {line(
                        <CopyIcon strokeWidth={1.75} />,
                        'Recovery codes',
                        null,
                        '8 of 10 left, for when you have lost your phone',
                        <Button size="sm" variant="outline">
                            Make new ones…
                        </Button>,
                    )}
                </List>
            </Section>
            <Section
                title="Where you are signed in"
                action={
                    <Button size="sm" variant="outline">
                        <LogOutIcon aria-hidden strokeWidth={1.75} />
                        Sign out everywhere else
                    </Button>
                }
            >
                <SessionList
                    onSignOut={() => {}}
                    sessions={[
                        {
                            id: '1',
                            device: 'Chrome on macOS',
                            place: 'Oslo, Norway',
                            lastActive: 'Active now',
                            isCurrent: true,
                        },
                        {
                            id: '2',
                            device: 'Safari on iPhone',
                            kind: 'phone',
                            place: 'Oslo, Norway',
                            lastActive: '2 hours ago',
                        },
                        { id: '3', device: 'Firefox on Windows', place: 'Bergen, Norway', lastActive: '12 Mar 2026' },
                    ]}
                />
            </Section>
        </SettingsFrame>
    );
};

export default Demo;
