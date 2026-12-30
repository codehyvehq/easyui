# Components and patterns

Made by `pnpm generate` from the guides of the docs site.

## Components

One control or element each. Import them from the package.

### Actions

- **Button**: Starts an action. One `default` button per view; everything beside it is `outline` or `ghost`.
- **ButtonGroup**: Joins related buttons, or a button and its menu, into one control.
- **CopyButton**: Copies a value and turns its icon into a check for a moment.
- **Toggle**: A button that stays pressed: bold text, a pinned view, archived rows shown.
- **ToggleGroup**: A set of toggles of which one, or several, are pressed.
- **DropdownMenu**: A menu of actions opened from a button.
- **ContextMenu**: The same actions as a row's menu, on right-click or a long press.
- **Menubar**: A bar of menus, for an editor with more commands than a toolbar holds.

### Forms

- **Field**: One field of a form: its label, its control, and a description or an error, tied together for screen readers.
- **Label**: Names a control outside a `Field`, such as a checkbox in a toolbar.
- **Input**: One line of text.
- **InputGroup**: A field with an icon, a unit or a small button inside its border.
- **Textarea**: Text of more than one line. With `autoSize` it grows as someone writes.
- **Select**: One choice out of a few that everyone knows, such as a role or a status.
- **NativeSelect**: The browser's own select, drawn as a field. For plain forms and long lists on phones.
- **Combobox**: A select with a search box, for a list too long to read: people, countries, workspaces.
- **MultiSelect**: Several choices from a list that can be searched, shown as chips in the field.
- **Checkbox**: Picks any number of things, or agrees to one. It takes effect when the form is sent.
- **RadioGroup**: One choice out of a few, all of them in view.
- **Switch**: Turns something on or off at once, without a save button.
- **Slider**: Picks a number, or a range, where the feel matters more than the exact value.
- **NumberInput**: A number with buttons to step it up and down.
- **PasswordInput**: A password that can be shown. For a new one, what it needs is ticked as it is typed.
- **InputOTP**: A one-time code. Typing, pasting and filling it from a message all work.
- **SearchInput**: Narrows a list as someone types.
- **TagInput**: Collects several values in one field, such as addresses to invite.
- **Calendar**: A month to pick a day or a range from.
- **DatePicker**: A field that opens a calendar. `DateRangePicker` adds ready-made ranges, such as the last 30 days.
- **MonthPicker**: A month without a day, such as when a card expires.
- **TimeInput**: A time in segments that can be typed or stepped.
- **ColorInput**: A color as text, with a sample that opens the browser's picker.
- **SwatchPicker**: One color out of a fixed set, for a label or a calendar.
- **FileField**: One file for a form: drop it or choose it, follow its upload, take it off.

### Data display

- **Avatar**: A person's picture, or their initials until it loads.
- **EntityTile**: A small tile that stands for a record: its initials or an icon. It never loads a picture.
- **Badge**: A word for a status, a plan or a count. It cannot be pressed.
- **StatusBadge**: A record's status, with the same word and tone on every screen.
- **StatusDot**: A dot for something live: online, syncing, failed.
- **Tag**: A value someone put on: a label, a filter, a recipient. It can be taken off.
- **Kbd**: A key, or keys pressed together.
- **List**: Rows in one card, each with something before it, a name and a line, and something after it.
- **DescriptionList**: The facts of a record: a name and a value on each line.
- **Stat**: One number with its name and how it changed.
- **Timeline**: What happened to a record, the newest first.
- **Accordion**: Sections that open one at a time, for questions and long settings.
- **Collapsible**: Shows and hides one part, such as the advanced settings of a form.
- **CodeBlock**: Code or the output of a command, with a button to copy it.
- **CopyField**: A value to copy as it is: a key, a webhook address, an invite link.
- **Typography**: `Heading` and `Text` set words in the type roles, with the right element under them.
- **Prose**: Long text from Markdown or an editor, such as an article or legal terms.

### Tables

- **Table**: Rows and columns, inside a card.
- **DataTable**: A table that sorts, selects, hides columns and pages, with its tools in one row above it.
- **TableFilterRow**: The filters that are on, between the column names and the first row.

### Charts

- **LineChart**: How something changes over time.
- **BarChart**: Amounts to compare, for each period or group.
- **ShareBar**: One whole split into its parts, with the amount and share of each.
- **Sparkline**: A line the size of a word, beside a number or in a row.

### Feedback

- **Alert**: A note in a page or a card about something that needs reading.
- **Banner**: One line over the whole app: a trial that ends, planned downtime, being signed in as someone else.
- **Toast**: Says that something was done, then leaves. Mount `Toaster` once and call `toast()` from anywhere.
- **Progress**: How far a task has come. Without a value it only says that something is running.
- **Meter**: How much of a limit is used. It warns near the end and turns red past it.
- **Spinner**: Something is loading and its shape is not known.
- **Skeleton**: The shape of what is coming, while it loads.
- **EmptyState**: What a list shows before it has anything.

### Navigation

- **Breadcrumb**: Where a page is, from the top of the app down.
- **Tabs**: Views that take turns in one place on a page.
- **UnderlineTabs**: The tabs of a record, with counts, over a line as wide as the page.
- **LinkTabs**: Tabs that are pages: each has its own address.
- **SegmentedControl**: Two to five views of the same thing. One is always on.
- **Pagination**: Numbered pages, for a list people jump around in.
- **LoadMore**: The end of a list that loads in parts.
- **Stepper**: Where someone is in a fixed series of steps.
- **NavigationMenu**: The links of a public site, some of which open a panel.
- **Sidebar**: The parts a navigation column is made of. `NavRail` puts them together for you.
- **Command**: A list of actions that can be searched. In `CommandDialog` it is the palette behind ⌘K.

### Overlays

- **Dialog**: A small panel over the page, for something that has to be finished first.
- **Modal**: The frame of every larger dialog: a header with the trail to where you are, a body that scrolls, and a footer.
- **AlertDialog**: The parts of a question that has to be answered. `QuestionDialog` puts them together.
- **Sheet**: A panel from the edge of the screen. The base of the drawers.
- **Drawer**: A panel from the bottom, for phones. It can be dragged down to close.
- **Popover**: A small panel that belongs to a button: a filter, a few settings.
- **HoverCard**: More about a person or a record, on hover.
- **Tooltip**: The name of an icon button, or the whole of a text that was cut.

### Layout

- **Separator**: A line between things that belong apart.
- **ScrollArea**: A part that scrolls on its own, with a thin scrollbar.
- **AspectRatio**: Keeps a picture or a video in its shape while it loads.

## Patterns

Several components put together for one job. Import them from the package too.

### App shell

- **AppShell**: The frame of every signed-in page: the rail, the bar and the page in a raised panel.
- **AppHeader**: The bar over a page: the button that folds the rail, the trail, and what belongs to the whole app.
- **NavRail**: The app's navigation, drawn from a list of groups. It folds to icons, and to a sheet on phones.
- **SidebarAccountMenu**: The menu at the top of the rail: which workspace this is, the way to another one, and Sign out.
- **NavCommandPalette**: The command palette over the app's own navigation.
- **PageTabs**: The tabs of a section of the app, each its own page. Goes over or under the `PageHeader`.
- **SettingsMenu**: The menu beside settings pages. On a narrow screen it is one row that scrolls.
- **AnnouncementBanner**: News over the whole app that stays closed once someone closes it.
- **BrandLogo**: The brand of a workspace or the app: its logo, or its initial and its name.

### Page layout

- **PageHeader**: The head of every page: a tile, the title with its status, one line under it, and the actions at the right.
- **Section**: A titled part of a page: the title on the page, the content in a card 12px under it.
- **ListCard**: The card around a list or a table, with a head and a foot.
- **SettingsCard**: Settings that are saved together, with the button at the foot of the card.
- **SettingsLayout**: Settings pages: their menu in a column, the page beside it.
- **ToggleRow**: A setting as a row: its name, what it does, and a switch at the end.
- **CardActions**: The foot of a settings card: Saved, Discard and Save.
- **ActionBar**: The state and the buttons of a long form, in the row of its title. On a phone it moves to the foot of the screen.
- **BlankScreen**: A page that has its place in the navigation and nothing in it yet.

### Lists and records

- **RecordTable**: The admin panel's list of records: a tile, a name and a line under it, then the columns there is room for.
- **RowWithMenu**: A row with its actions behind ⋯, and the same ones on right-click.
- **FilterBar**: The row over a list with a few statuses: a segment for each, and a search.
- **FilterMenu**: The filters of a list behind one button, with how many are on.
- **SortMenu**: The orders of a list behind one button. Several can be on; each chip turns around with a press.
- **ColumnMenu**: Which columns a table shows.
- **Pager**: The foot of a list: which rows these are, how many to show, and the way to the next ones.
- **KeyFigures**: The numbers a page opens with, in one card: two by two, and in a row where there is room.
- **StatTile**: A `Stat` in its own card, for a dashboard of separate numbers.
- **FileCard**: A file or a folder in a grid, its preview over its name.
- **MessageThread**: A conversation in the order it was written: support messages, comments, a review.
- **NotificationList**: What happened while someone was away, with the unread ones marked.

### Dialogs and drawers

- **FormDialog**: One form in a modal. Enter sends it, and it stays open while there are changes.
- **QuestionDialog**: Asks before something happens that others will notice.
- **ConfirmDangerDialog**: For what cannot be undone. Someone types a word before the button works.
- **SideDrawer**: A record beside the list it came from, with the way to the next one.
- **FormDrawer**: A longer form beside the page it changes.

### States

- **ErrorState**: A page or a part of it that could not load, or does not exist.
- **ListStateView**: The four states of a list that has no rows to show: loading, empty, no match and error.
- **QueryBoundary**: Loading, error and data of one request in one place.

### Accounts and team

- **AuthLayout**: The page around every form outside the app: signing in and up, a lost password, a code, an invitation.
- **OnboardingChecklist**: The first steps of a new workspace: how far along it is, how long the rest takes, and the next step open.
- **InviteMembers**: Several people invited at once, with one role and the seats that are left.
- **SessionList**: Where someone is signed in, with a way to end each place.
- **ConnectorCard**: A service that can be connected, on a page of integrations.

### Billing

- **PlanCards**: The plans side by side, for a pricing page or an upgrade.
- **PlanComparison**: Every feature of the plans side by side, for those who read it all before they pay.
- **UsageCard**: What a workspace uses of its plan, limit by limit.
- **PaymentMethod**: A saved way to pay, in a list of them.
- **PrintDocument**: An invoice, a receipt or a quote on A4, on the screen and in print.

### Public site

- **SiteHeader**: The head of the public site.
- **SiteFooter**: The foot of the public site.
- **MarketingSection**: A part of a public page: a title, a line under it, and its content.
- **FeatureCard**: One feature: an icon, its name and a sentence.
- **CtaBand**: The end of a public page: one more reason and one button.
- **PostCard**: An article in a list, all of it a link.
- **ConsentBanner**: Asks about cookies without covering the page.
