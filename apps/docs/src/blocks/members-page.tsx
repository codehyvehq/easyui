import * as React from 'react';
import {
    AppHeader,
    AppShell,
    Button,
    EntityTile,
    KeyFigure,
    KeyFigures,
    NavRail,
    PageHeader,
    RecordTable,
    RowActionsMenu,
    SearchInput,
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
    MailIcon,
    PencilIcon,
    ReceiptTextIcon,
    SettingsIcon,
    ShieldIcon,
    TrashIcon,
    UserIcon,
    UserPlusIcon,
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
    const people = [
        ['Maya Lindqvist', 'maya@example.com', 'Owner', 'Active now'],
        ['Jonas Weber', 'jonas@example.com', 'Admin', '2 hours ago'],
        ['Priya Raman', 'priya@example.com', 'Member', 'Yesterday'],
        ['Tom Okafor', 'tom@example.com', 'Viewer', '9 Mar 2026'],
    ];
    return (
        <SettingsFrame path="/settings/members" label="Members">
            <PageHeader
                title="Members"
                tile={<EntityTile size="2xl" shape="square" icon={<UsersIcon strokeWidth={1.75} />} />}
                description="Who can sign in to this workspace, and what they may do."
                actions={
                    <Button>
                        <UserPlusIcon aria-hidden strokeWidth={1.75} />
                        Invite members
                    </Button>
                }
            />
            <KeyFigures>
                <KeyFigure name="Members" value="12">
                    of 25 seats
                </KeyFigure>
                <KeyFigure name="Invited" value="2">
                    Waiting for an answer
                </KeyFigure>
                <KeyFigure name="Two-factor on" value="9">
                    3 still without
                </KeyFigure>
                <KeyFigure name="Admins" value="2">
                    And one owner
                </KeyFigure>
            </KeyFigures>
            <Section
                title="Members"
                action={
                    <SearchInput
                        size="sm"
                        aria-label="Search members"
                        placeholder="Search members"
                        groupClassName="w-52"
                    />
                }
            >
                <RecordTable
                    label="Members"
                    heading="Member"
                    rows={people}
                    keyOf={(row) => row[1]!}
                    name={(row) => row[0]!}
                    about={(row) => row[1]}
                    tile={(row) => <EntityTile shape="round" size="lg" name={row[0]} />}
                    columns={[
                        { label: 'Role', shows: 'always', cell: (row) => row[2] },
                        { label: 'Last seen', shows: 'medium', isQuiet: true, cell: (row) => row[3] },
                        {
                            label: 'Actions',
                            isEnd: true,
                            shows: 'always',
                            cell: (row) => (
                                <RowActionsMenu
                                    label={`Actions for ${row[0]}`}
                                    items={[
                                        { label: 'Change role…', icon: PencilIcon, onSelect() {} },
                                        {
                                            label: 'Remove…',
                                            icon: TrashIcon,
                                            destructive: true,
                                            separator: true,
                                            onSelect() {},
                                        },
                                    ]}
                                />
                            ),
                        },
                    ]}
                />
            </Section>
            <Section title="Invitations">
                <RecordTable
                    label="Invitations"
                    heading="Invited"
                    rows={[
                        ['ana@example.com', 'Invited by Maya, 16 Mar', 'Member', 'Ends in 6 days'],
                        ['lena@example.com', 'Invited by Jonas, 10 Mar', 'Viewer', 'Ends today'],
                    ]}
                    keyOf={(row) => row[0]!}
                    name={(row) => row[0]!}
                    about={(row) => row[1]}
                    tile={() => <EntityTile shape="round" size="lg" icon={<MailIcon strokeWidth={1.75} />} />}
                    columns={[
                        { label: 'Role', cell: (row) => row[2] },
                        { label: 'Ends', shows: 'medium', isQuiet: true, cell: (row) => row[3] },
                        {
                            label: 'Actions',
                            isEnd: true,
                            shows: 'always',
                            cell: () => (
                                <Button size="sm" variant="outline">
                                    Send again
                                </Button>
                            ),
                        },
                    ]}
                />
            </Section>
        </SettingsFrame>
    );
};

export default Demo;
