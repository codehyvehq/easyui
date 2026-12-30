interface Example {
    /** The file name of the example and the guide, and the last part of the address of the page. */
    slug: string;
    name: string;
    /** The size the example is drawn at, in pixels. */
    width: number;
    height: number;
    /** Drawn edge to edge, without the 24px around it. */
    bare?: boolean;
    /** What is pressed after the first render, for an example shown open. */
    opens?: string;
}

export interface CatalogGroup {
    name: string;
    entries: ReadonlyArray<Example>;
}

export interface CatalogSection {
    name: string;
    /** The first part of the address of its pages. */
    slug: string;
    about: string;
    groups: ReadonlyArray<CatalogGroup>;
}

/**
 * Everything the docs show, from small to large. What the package exports is a component or a
 * pattern. What people copy is a block; its code is in `blocks/`, that of the others in `examples/`.
 */
export const sections: ReadonlyArray<CatalogSection> = [
    {
        name: 'Foundations',
        slug: 'foundations',
        about: 'The type, colors, heights and sizes that everything else is made of.',
        groups: [
            {
                name: 'Foundations',
                entries: [
                    { slug: 'type-scale', name: 'TypeScale', width: 760, height: 520 },
                    { slug: 'color-roles', name: 'ColorRoles', width: 760, height: 384 },
                    { slug: 'elevation', name: 'Elevation', width: 760, height: 330 },
                    { slug: 'sizes', name: 'Sizes', width: 760, height: 400 },
                ],
            },
        ],
    },
    {
        name: 'Components',
        slug: 'components',
        about: 'One control or element each. Import them from the package.',
        groups: [
            {
                name: 'Actions',
                entries: [
                    { slug: 'button', name: 'Button', width: 760, height: 184 },
                    { slug: 'button-group', name: 'ButtonGroup', width: 760, height: 80 },
                    { slug: 'copy-button', name: 'CopyButton', width: 760, height: 80 },
                    { slug: 'toggle', name: 'Toggle', width: 760, height: 80 },
                    { slug: 'toggle-group', name: 'ToggleGroup', width: 760, height: 80 },
                    { slug: 'dropdown-menu', name: 'DropdownMenu', width: 760, height: 330 },
                    { slug: 'context-menu', name: 'ContextMenu', width: 760, height: 144 },
                    { slug: 'menubar', name: 'Menubar', width: 760, height: 220 },
                ],
            },
            {
                name: 'Forms',
                entries: [
                    { slug: 'field', name: 'Field', width: 760, height: 528 },
                    { slug: 'label', name: 'Label', width: 760, height: 68 },
                    { slug: 'input', name: 'Input', width: 760, height: 168 },
                    { slug: 'input-group', name: 'InputGroup', width: 760, height: 124 },
                    { slug: 'textarea', name: 'Textarea', width: 760, height: 122 },
                    { slug: 'select', name: 'Select', width: 760, height: 260 },
                    { slug: 'native-select', name: 'NativeSelect', width: 760, height: 80 },
                    { slug: 'combobox', name: 'Combobox', width: 760, height: 340, opens: 'button' },
                    { slug: 'multi-select', name: 'MultiSelect', width: 760, height: 80 },
                    { slug: 'checkbox', name: 'Checkbox', width: 760, height: 132 },
                    { slug: 'radio-group', name: 'RadioGroup', width: 760, height: 210 },
                    { slug: 'switch', name: 'Switch', width: 760, height: 68 },
                    { slug: 'slider', name: 'Slider', width: 760, height: 68 },
                    { slug: 'number-input', name: 'NumberInput', width: 760, height: 80 },
                    { slug: 'password-input', name: 'PasswordInput', width: 760, height: 186 },
                    { slug: 'input-otp', name: 'InputOTP', width: 760, height: 92 },
                    { slug: 'search-input', name: 'SearchInput', width: 760, height: 80 },
                    { slug: 'tag-input', name: 'TagInput', width: 760, height: 108 },
                    { slug: 'calendar', name: 'Calendar', width: 760, height: 330 },
                    { slug: 'date-picker', name: 'DatePicker', width: 760, height: 90 },
                    { slug: 'month-picker', name: 'MonthPicker', width: 760, height: 80 },
                    { slug: 'time-input', name: 'TimeInput', width: 760, height: 80 },
                    { slug: 'color-input', name: 'ColorInput', width: 760, height: 80 },
                    { slug: 'swatch-picker', name: 'SwatchPicker', width: 760, height: 76 },
                    { slug: 'file-field', name: 'FileField', width: 760, height: 356 },
                ],
            },
            {
                name: 'Data display',
                entries: [
                    { slug: 'avatar', name: 'Avatar', width: 760, height: 96 },
                    { slug: 'entity-tile', name: 'EntityTile', width: 760, height: 104 },
                    { slug: 'badge', name: 'Badge', width: 760, height: 108 },
                    { slug: 'status-badge', name: 'StatusBadge', width: 760, height: 72 },
                    { slug: 'status-dot', name: 'StatusDot', width: 760, height: 68 },
                    { slug: 'tag', name: 'Tag', width: 760, height: 72 },
                    { slug: 'kbd', name: 'Kbd', width: 760, height: 68 },
                    { slug: 'list', name: 'List', width: 760, height: 244 },
                    { slug: 'description-list', name: 'DescriptionList', width: 760, height: 268 },
                    { slug: 'stat', name: 'Stat', width: 760, height: 124 },
                    { slug: 'timeline', name: 'Timeline', width: 760, height: 230 },
                    { slug: 'accordion', name: 'Accordion', width: 760, height: 218 },
                    { slug: 'collapsible', name: 'Collapsible', width: 760, height: 142 },
                    { slug: 'code-block', name: 'CodeBlock', width: 760, height: 148 },
                    { slug: 'copy-field', name: 'CopyField', width: 760, height: 124 },
                    { slug: 'typography', name: 'Typography', width: 760, height: 296 },
                    { slug: 'prose', name: 'Prose', width: 760, height: 332 },
                ],
            },
            {
                name: 'Tables',
                entries: [
                    { slug: 'table', name: 'Table', width: 760, height: 278 },
                    { slug: 'data-table', name: 'DataTable', width: 760, height: 450 },
                    { slug: 'table-filter-row', name: 'TableFilterRow', width: 760, height: 356 },
                ],
            },
            {
                name: 'Charts',
                entries: [
                    { slug: 'line-chart', name: 'LineChart', width: 760, height: 296 },
                    { slug: 'bar-chart', name: 'BarChart', width: 760, height: 296 },
                    { slug: 'share-bar', name: 'ShareBar', width: 760, height: 144 },
                    { slug: 'sparkline', name: 'Sparkline', width: 760, height: 96 },
                ],
            },
            {
                name: 'Feedback',
                entries: [
                    { slug: 'alert', name: 'Alert', width: 760, height: 234 },
                    { slug: 'banner', name: 'Banner', width: 760, height: 180 },
                    { slug: 'toast', name: 'Toast', width: 760, height: 300 },
                    { slug: 'progress', name: 'Progress', width: 760, height: 96 },
                    { slug: 'meter', name: 'Meter', width: 760, height: 176 },
                    { slug: 'spinner', name: 'Spinner', width: 760, height: 68 },
                    { slug: 'skeleton', name: 'Skeleton', width: 760, height: 252 },
                    { slug: 'empty-state', name: 'EmptyState', width: 760, height: 282 },
                ],
            },
            {
                name: 'Navigation',
                entries: [
                    { slug: 'breadcrumb', name: 'Breadcrumb', width: 760, height: 68 },
                    { slug: 'tabs', name: 'Tabs', width: 760, height: 224 },
                    { slug: 'underline-tabs', name: 'UnderlineTabs', width: 760, height: 132 },
                    { slug: 'link-tabs', name: 'LinkTabs', width: 760, height: 88 },
                    { slug: 'segmented-control', name: 'SegmentedControl', width: 760, height: 80 },
                    { slug: 'pagination', name: 'Pagination', width: 760, height: 80 },
                    { slug: 'load-more', name: 'LoadMore', width: 760, height: 96 },
                    { slug: 'stepper', name: 'Stepper', width: 760, height: 218 },
                    { slug: 'navigation-menu', name: 'NavigationMenu', width: 760, height: 80 },
                    { slug: 'sidebar', name: 'Sidebar', width: 760, height: 432 },
                    { slug: 'command', name: 'Command', width: 760, height: 340 },
                ],
            },
            {
                name: 'Overlays',
                entries: [
                    { slug: 'dialog', name: 'Dialog', width: 760, height: 340 },
                    { slug: 'modal', name: 'Modal', width: 760, height: 440 },
                    { slug: 'alert-dialog', name: 'AlertDialog', width: 760, height: 300 },
                    { slug: 'sheet', name: 'Sheet', width: 760, height: 380 },
                    { slug: 'drawer', name: 'Drawer', width: 760, height: 360 },
                    { slug: 'popover', name: 'Popover', width: 760, height: 260 },
                    { slug: 'hover-card', name: 'HoverCard', width: 760, height: 200 },
                    { slug: 'tooltip', name: 'Tooltip', width: 760, height: 112 },
                ],
            },
            {
                name: 'Layout',
                entries: [
                    { slug: 'separator', name: 'Separator', width: 760, height: 68 },
                    { slug: 'scroll-area', name: 'ScrollArea', width: 760, height: 176 },
                    { slug: 'aspect-ratio', name: 'AspectRatio', width: 760, height: 184 },
                ],
            },
        ],
    },
    {
        name: 'Patterns',
        slug: 'patterns',
        about: 'Several components put together for one job. Import them from the package too.',
        groups: [
            {
                name: 'App shell',
                entries: [
                    { slug: 'app-shell', name: 'AppShell', width: 1200, height: 560, bare: true },
                    { slug: 'app-header', name: 'AppHeader', width: 960, height: 56 },
                    { slug: 'nav-rail', name: 'NavRail', width: 900, height: 480 },
                    {
                        slug: 'sidebar-account-menu',
                        name: 'SidebarAccountMenu',
                        width: 760,
                        height: 330,
                        opens: 'button',
                    },
                    { slug: 'nav-command-palette', name: 'NavCommandPalette', width: 760, height: 420 },
                    { slug: 'page-tabs', name: 'PageTabs', width: 760, height: 88 },
                    { slug: 'settings-menu', name: 'SettingsMenu', width: 1100, height: 280 },
                    { slug: 'announcement-banner', name: 'AnnouncementBanner', width: 760, height: 84 },
                    { slug: 'brand-logo', name: 'BrandLogo', width: 760, height: 84 },
                ],
            },
            {
                name: 'Page layout',
                entries: [
                    { slug: 'page-header', name: 'PageHeader', width: 760, height: 200 },
                    { slug: 'section', name: 'Section', width: 760, height: 206 },
                    { slug: 'list-card', name: 'ListCard', width: 760, height: 216 },
                    { slug: 'settings-card', name: 'SettingsCard', width: 760, height: 260 },
                    { slug: 'settings-layout', name: 'SettingsLayout', width: 1100, height: 394 },
                    { slug: 'toggle-row', name: 'ToggleRow', width: 760, height: 244 },
                    { slug: 'card-actions', name: 'CardActions', width: 760, height: 80 },
                    { slug: 'action-bar', name: 'ActionBar', width: 760, height: 88 },
                    { slug: 'blank-screen', name: 'BlankScreen', width: 760, height: 416 },
                ],
            },
            {
                name: 'Lists and records',
                entries: [
                    { slug: 'record-table', name: 'RecordTable', width: 760, height: 282 },
                    { slug: 'row-with-menu', name: 'RowWithMenu', width: 760, height: 164 },
                    { slug: 'filter-bar', name: 'FilterBar', width: 960, height: 80 },
                    {
                        slug: 'filter-menu',
                        name: 'FilterMenu',
                        width: 760,
                        height: 330,
                        opens: 'button[aria-haspopup]:not([role=combobox])',
                    },
                    { slug: 'sort-menu', name: 'SortMenu', width: 760, height: 300, opens: 'button[aria-haspopup]' },
                    {
                        slug: 'column-menu',
                        name: 'ColumnMenu',
                        width: 760,
                        height: 230,
                        opens: 'button[aria-haspopup]',
                    },
                    { slug: 'pager', name: 'Pager', width: 760, height: 100 },
                    { slug: 'key-figures', name: 'KeyFigures', width: 760, height: 282 },
                    { slug: 'stat-tile', name: 'StatTile', width: 760, height: 158 },
                    { slug: 'file-card', name: 'FileCard', width: 760, height: 280 },
                    { slug: 'message-thread', name: 'MessageThread', width: 760, height: 240 },
                    { slug: 'notification-list', name: 'NotificationList', width: 760, height: 292 },
                ],
            },
            {
                name: 'Dialogs and drawers',
                entries: [
                    { slug: 'form-dialog', name: 'FormDialog', width: 760, height: 420 },
                    { slug: 'question-dialog', name: 'QuestionDialog', width: 760, height: 300 },
                    { slug: 'confirm-danger-dialog', name: 'ConfirmDangerDialog', width: 760, height: 420 },
                    { slug: 'side-drawer', name: 'SideDrawer', width: 760, height: 520 },
                    { slug: 'form-drawer', name: 'FormDrawer', width: 760, height: 480 },
                ],
            },
            {
                name: 'States',
                entries: [
                    { slug: 'error-state', name: 'ErrorState', width: 760, height: 284 },
                    { slug: 'list-state-view', name: 'ListStateView', width: 760, height: 286 },
                    { slug: 'query-boundary', name: 'QueryBoundary', width: 760, height: 128 },
                ],
            },
            {
                name: 'Accounts and team',
                entries: [
                    { slug: 'auth-layout', name: 'AuthLayout', width: 960, height: 620, bare: true },
                    { slug: 'onboarding-checklist', name: 'OnboardingChecklist', width: 760, height: 468 },
                    { slug: 'invite-members', name: 'InviteMembers', width: 760, height: 280 },
                    { slug: 'session-list', name: 'SessionList', width: 760, height: 232 },
                    { slug: 'connector-card', name: 'ConnectorCard', width: 760, height: 202 },
                ],
            },
            {
                name: 'Billing',
                entries: [
                    { slug: 'plan-cards', name: 'PlanCards', width: 1040, height: 584 },
                    { slug: 'plan-comparison', name: 'PlanComparison', width: 960, height: 480 },
                    { slug: 'usage-card', name: 'UsageCard', width: 760, height: 356 },
                    { slug: 'payment-method', name: 'PaymentMethod', width: 760, height: 172 },
                    { slug: 'print-document', name: 'PrintDocument', width: 860, height: 666 },
                ],
            },
            {
                name: 'Public site',
                entries: [
                    { slug: 'site-header', name: 'SiteHeader', width: 1120, height: 65, bare: true },
                    { slug: 'site-footer', name: 'SiteFooter', width: 1120, height: 282, bare: true },
                    { slug: 'marketing-section', name: 'MarketingSection', width: 1120, height: 542, bare: true },
                    { slug: 'feature-card', name: 'FeatureCard', width: 760, height: 262 },
                    { slug: 'cta-band', name: 'CtaBand', width: 1120, height: 514, bare: true },
                    { slug: 'post-card', name: 'PostCard', width: 860, height: 218 },
                    { slug: 'consent-banner', name: 'ConsentBanner', width: 960, height: 260 },
                ],
            },
        ],
    },
    {
        name: 'Blocks',
        slug: 'blocks',
        about: 'Whole pages and larger pieces with sample content. Copy the code and change it.',
        groups: [
            {
                name: 'App pages',
                entries: [
                    { slug: 'overview-page', name: 'OverviewPage', width: 1280, height: 934, bare: true },
                    { slug: 'first-day-page', name: 'FirstDayPage', width: 1280, height: 822, bare: true },
                    { slug: 'list-page', name: 'ListPage', width: 1280, height: 760, bare: true },
                    { slug: 'record-page', name: 'RecordPage', width: 1280, height: 1000, bare: true },
                ],
            },
            {
                name: 'Settings and billing',
                entries: [
                    { slug: 'settings-page', name: 'SettingsPage', width: 1280, height: 1020, bare: true },
                    { slug: 'members-page', name: 'MembersPage', width: 1280, height: 880, bare: true },
                    { slug: 'security-page', name: 'SecurityPage', width: 1280, height: 852, bare: true },
                    { slug: 'billing-page', name: 'BillingPage', width: 1280, height: 1136, bare: true },
                    { slug: 'plans-page', name: 'PlansPage', width: 1280, height: 1210, bare: true },
                ],
            },
            {
                name: 'Sign-in and first steps',
                entries: [
                    { slug: 'sign-in-page', name: 'SignInPage', width: 1280, height: 800, bare: true },
                    { slug: 'sign-up-page', name: 'SignUpPage', width: 1280, height: 900, bare: true },
                    { slug: 'forgot-password-page', name: 'ForgotPasswordPage', width: 1280, height: 640, bare: true },
                    { slug: 'check-email-page', name: 'CheckEmailPage', width: 1280, height: 640, bare: true },
                    { slug: 'reset-password-page', name: 'ResetPasswordPage', width: 1280, height: 680, bare: true },
                    { slug: 'two-factor-page', name: 'TwoFactorPage', width: 1280, height: 680, bare: true },
                    { slug: 'accept-invite-page', name: 'AcceptInvitePage', width: 1280, height: 720, bare: true },
                    {
                        slug: 'create-workspace-page',
                        name: 'CreateWorkspacePage',
                        width: 1280,
                        height: 860,
                        bare: true,
                    },
                ],
            },
            {
                name: 'Public site',
                entries: [{ slug: 'landing-page', name: 'LandingPage', width: 1280, height: 3516, bare: true }],
            },
            {
                name: 'Tables and forms',
                entries: [
                    { slug: 'table-states', name: 'TableStates', width: 760, height: 570 },
                    { slug: 'table-groups', name: 'TableGroups', width: 760, height: 338 },
                    { slug: 'expandable-table', name: 'ExpandableTable', width: 760, height: 292 },
                    { slug: 'form-controls', name: 'FormControls', width: 900, height: 374 },
                ],
            },
        ],
    },
];

/** One page of the docs, with the section and the group it is in. */
export interface CatalogEntry extends Example {
    section: CatalogSection;
    group: string;
    /** The address of the page. */
    href: string;
}

export const catalog: ReadonlyArray<CatalogEntry> = sections.flatMap((section) =>
    section.groups.flatMap(({ name, entries }) =>
        entries.map((entry) => ({ ...entry, section, group: name, href: `/${section.slug}/${entry.slug}` })),
    ),
);
