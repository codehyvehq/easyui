Easy UI Kit is a calm, dense set of parts for software that people work in all day: the admin panel,
the settings, the billing, the sign-in page and the public site of a SaaS product. The work comes
first. The frame around it stays quiet.

Three ideas hold it together:

- **Rank with weight, not with decoration.** One filled button in a view. Titles in `ink`, second
  lines in `ink-3`. A border or an icon has to explain something to stay.
- **One pattern for one job.** Every list, record, form and confirmation looks and works the same on
  every page, so people learn it once.
- **Numbers and status are facts.** Show what they compare with, say the status in a word, and never
  rely on color alone.

## Writing

Plain words, in sentence case. Say what happens, not how the system works.

| Where         | Write                                                                       | Not                                      |
| ------------- | --------------------------------------------------------------------------- | ---------------------------------------- |
| Button        | Create invoice                                                              | Submit                                   |
| Page subtitle | Everyone who has signed up, and the plan they are on.                       | Manage your workspaces efficiently       |
| Question      | Suspend this workspace?                                                     | Are you sure?                            |
| What follows  | Its 12 members cannot sign in until you turn it on again.                   | This action may have consequences.       |
| Error         | The invoices did not load. Check your connection and try again.             | Oops! Something went wrong.              |
| Empty list    | No invoices yet. The first one is made when a workspace starts a paid plan. | No data                                  |
| Toast         | Invoice sent                                                                | Your invoice has been sent successfully! |

- A button names its action, and the question before it uses the same verb. The menu says Suspend,
  the dialog asks "Suspend this workspace?", and its button says Suspend.
- Add "…" to an action that asks for more before it happens: "Delete workspace…".
- Main pages have a one-sentence subtitle. Pages inside them do not: they show the line that
  identifies the record, such as its address or number.
- Dates are written `17 Mar 2026` in tables and "2 hours ago" where only freshness matters. Numbers
  have separators and `tabular-nums`. Money always has its currency.
- No exclamation marks, no emoji, no invented terms.

## Color

The interface is neutral. Indigo marks the one thing to press, the thing that is chosen, and
progress.

- **Grounds.** `sidebar` is the frame, `canvas` the page inside it, `surface` the cards on the page,
  `surface-raised` whatever floats. `surface-sunken` is a footer strip or a read-only field.
- **Text.** `ink` for titles and values, `ink-2` for descriptions, `ink-3` for captions and table
  headings. `ink-4` and `ink-5` are for icons and lines, never for text.
- **Lines.** `line` around cards, `line-2` between rows inside them, `line-strong` around fields.
- **Action.** `action` fills the main button, once in a view. The others are outline buttons.
  `danger` fills the button that confirms something destructive, and only inside the dialog.
- **Accent.** `brand` for fills, `brand-deep` for links and accent text, `brand-bg` with
  `brand-line` for a chosen card, `selected` for a chosen row.
- **Status.** Each has a fill, a `-bg`, an `-ink` and a `-line`: `success`, `warning`, `danger`,
  `info`, `feature`. Put the `-ink` on its own `-bg`, with a word: "Past due", never a bare dot.
- **States.** `hover`, `pressed` and `disabled` are see-through plates, so they work on every
  ground.
- **Charts.** `chart-1` to `chart-8`, in that order, each kept by the same thing for as long as it
  is on the page. They are not for status.

`chart-3` is a light amber that reaches only 1.6:1 on a light `surface`, and `chart-6` just under
3:1. `chart-6` and `chart-7` are also hard to tell apart. Wherever they appear, give the series a
legend and a written value, as the chart components do. Past four series, group the rest as "Other".

## Type

Inter for everything, Hind Siliguri beside it for Bangla, and the system's own mono for code, keys
and addresses. Two weights do the work: 400 to read, 500 for titles, labels and buttons. 600 is for
public pages and the logo.

- `page-title` once on a page, `section-title` on sections and cards, `body` (14px) for controls and
  names, `description` (13px) for second lines and table cells, `meta` (12px) for captions and table
  headings. Only counts, small badges, keyboard keys and the letters in a small tile are 11px, and
  nothing you read as a sentence is.
- A number that leads is a `figure` (24px), or a `figure-sm` (18px) in a small card. Both are 500
  and set with `tabular-nums`. Never make a number bold.
- Rank by color and weight before size. A record page rarely needs more than three sizes.
- Letters tighten a little with every step up in size, from -0.003em at 13px to -0.022em at a
  `figure`. The styles carry this, so never set the spacing by hand.
- Long names are cut with an ellipsis and stay readable on hover. Amounts and dates are never cut.

## Space and layout

A 4px grid, with four distances that do most of the work:

| Distance | Token     | Where                                                 |
| -------- | --------- | ----------------------------------------------------- |
| 24px     | `space-6` | Between blocks of a page, and its edge                |
| 16px     | `space-4` | Inside a card; the page edge on a phone               |
| 12px     | `space-3` | A section title to its card; an icon tile to its text |
| 8px      | `space-2` | Between controls in a row                             |

Nothing inside the product is spaced wider than `space-6`. Public pages use `space-16` and
`space-24` around sections.

- The shell is a rail and an inset page. Lists run to `container-wide`, settings to
  `container-settings`, articles to `container-reading`.
- Every page opens with a `PageHeader`: a tile as tall as the title and its second line together,
  the title with its status, one line, and the actions on the right.
- Every card has 16px at its sides, whether it holds a table, a list, facts or a chart, so their
  first letters stand under each other. Public pages use 24px.
- Rows have one of three heights: 36px in a compact table, 44px for one line, 60px for a tile with
  two lines. The head of a table is 36px, the foot of a card 48px.
- Cards beside each other have the same height, and so do rows in a list. Cut text rather than let
  one grow.
- The toolbar of a list is one row in one order: search, date, `FilterMenu`, `SortMenu`,
  `ColumnMenu`, then the view. The filters that are on stand in the table, between its column names
  and its first row.
- Controls keep their height at every width: 32px by default (`size-control-md`), 28px in small
  places, 40px on sign-in and public pages. On touch screens fields grow to 44px, and buttons keep
  their size while the area that reacts grows to 44px.
- Group the rail by the order of the work, with settings last. Nothing goes in its foot.

## Corners, borders and shadows

- `radius-control` (8px) for buttons and fields, `radius-card` (10px) for cards, `radius-panel`
  (12px) for dialogs and drawers, `radius-full` for badges and avatars. An inner corner is the outer
  one minus the padding.
- A shadow says how high a thing is. There are four heights:

| Height            | Shadow                                   | What                                       |
| ----------------- | ---------------------------------------- | ------------------------------------------ |
| On the page       | `shadow-2xs`, with a `line` border       | Every card, list and table                 |
| Under the pointer | `shadow-md`, with a `line-strong` border | A card that is a link, while hovered       |
| Floating          | `shadow-popover`                         | Menus, selects, popovers, the consent card |
| Over the page     | `shadow-overlay`                         | Dialogs, sheets and drawers                |

- Each is short and close: a hairline ring, a contact shadow and one soft layer under it. No wide
  haze, and never a colored shadow.
- Toasts and tooltips have their own, `shadow-toast` and `shadow-tooltip`. From `shadow-sm` up the
  ring keeps an edge in dark mode.
- No gradients, no glass and no pictures behind text. The one texture is a fine grid behind the call
  to action on a public page.

## Forms

Every field is the same field. Text, password, search, select, combobox, tags, dates, times, numbers
and colors share one frame, so any two of them stand level beside each other.

| Size | Height | Where                                                    |
| ---- | ------ | -------------------------------------------------------- |
| `sm` | 28px   | A toolbar inside a card, the cells of a table            |
| `md` | 32px   | Every form in the app. The default                       |
| `lg` | 36px   | A single field that leads a page, such as a large search |
| `xl` | 40px   | Signing in, the first steps and public pages             |

- One size in one form, and its button has the same one.
- The frame is a `line-strong` border on `surface` with a `radius-control` corner. It darkens to
  `ink-4` under the pointer. Focus is a `ring` border with a soft halo, the same on every kind.
- An error turns the border red and says under the field what to write instead. A field that is
  right says so only when someone could not know, such as a free address.
- Read-only and disabled fields stand on `surface-sunken`. A read-only one can still be copied.
- The label is over the field. What belongs to it, such as "Forgot password?" or a count, stands at
  the end of its row.
- 16px between fields, 6px from a label to its field. Two short fields that belong together share a
  row.
- `RadioGroupCard` for two or three choices that need explaining. The chosen one has a `brand` ring.

## Signing in and the first steps

- `AuthLayout` holds every page outside the app. Signing in and up are split, with an `AuthShowcase`
  beside the form. Every single step after that, such as a code, a new password or an invitation, is
  one card in the middle.
- The order never changes: logo, title, one line, the ways in without a password, "or", the fields,
  one wide button, the way to the other page, the legal links.
- Name what the page is about: the address a link went to, the workspace someone joins, the role
  they get.
- Never say whether an address has an account. Say how long a link or a code works.
- After signing up, `StepperProgress` says how many steps are left. After that,
  `OnboardingChecklist` stands on the overview until it is done or closed.

## States

- **Hover** adds a plate, or moves a border from `line` to `line-strong`. A card that is a link goes
  to `shadow-md`.
- **Press** scales a button to 97%. The change starts on press, not on release.
- **Focus** is a solid 2px `ring`, shown for the keyboard.
- **Loading** keeps the size of what is coming: `Skeleton` for a page, a spinner inside the button
  that was pressed.
- **Empty, failed and no match** are three different things. Use `EmptyState`, `ErrorState` and
  `ListStateView`, each with the way out.
- **Disabled** is for a moment. If someone may never do it, leave it out.

## Tables

- **One column leads.** The cell that names the row is `tone="primary"`: 14px, 500, `ink`.
  Everything else is 13px in `ink-2`, and dates are `quiet`.
- **The head is a strip** on `surface-sunken`, 36px high, in `meta`. The arrow of the sort shows
  only on the column that is sorted, and on the others under the pointer.
- **Numbers stand at the end**, right-aligned with `numeric`, their heading too. Words and badges
  stand at the start.
- **Selecting moves nothing.** The number of chosen rows and what can be done with them take the
  place of the column names, at the same height.
- **The menu of a row is always in sight**, at the end, in `ink-3`.
- **The filters that are on** stand between the column names and the first row, each with a way to
  take it off, then "Clear all", then how much is left. They stay there when nothing matches.
- **Every list has the same foot**: which rows these are at the start, then rows per page and the
  page at the end.
- **The tools stand above the card**, not in it: search first, then the date, `FilterMenu`,
  `SortMenu`, `ColumnMenu` and the main button.
- Split a long table with `TableGroupRow`, and open a row in place with `TableExpandedRow`. A line
  stands between rows, never between columns, and rows are not striped.

## Which one to use

| You need                                            | Use                                                                 |
| --------------------------------------------------- | ------------------------------------------------------------------- |
| A short form or one decision                        | `FormDialog`: a trail at the top, Cancel and the action at the foot |
| A yes or no                                         | `QuestionDialog`                                                    |
| Something that cannot be undone                     | `ConfirmDangerDialog`, where the name is typed                      |
| A record without leaving its list                   | `SideDrawer`, with previous and next                                |
| A long form that belongs to a list                  | `FormDrawer`                                                        |
| To say that it worked                               | `Toast`, with Undo where possible                                   |
| To say what is wrong in a form                      | The error of its `Field`, never a toast                             |
| Something that stays true for a while               | `Alert` in the page, `Banner` over the whole app                    |
| A choice of a few known things                      | `Select`                                                            |
| A choice from a long list                           | `Combobox`                                                          |
| A table with one line for each thing                | `Table`, or `DataTable` to sort, select and page                    |
| A list of records with a name and a tile            | `RecordTable` with a `Pager`                                        |
| To show which filters are on                        | `filters` on the table; `FilterTags` only where there is no table   |
| One choice out of two or three that need explaining | `RadioGroupCard`                                                    |
| The first steps of a new workspace                  | `OnboardingChecklist`                                               |
| Steps in a fixed order, one page each               | `StepperProgress`                                                   |
| Plans to choose from                                | `PlanCards`, then `PlanComparison` for every feature                |
| What is used of a plan                              | `UsageCard`, or a single `Meter`                                    |
| Someone's cards                                     | `PaymentMethod` in a `Section`                                      |
| Where someone is signed in                          | `SessionList`                                                       |

## Icons

Lucide, drawn at a stroke of 1.75 and in the color of the text beside them. 16px (`size-icon-md`) by
default, 14px in small buttons, 12px in badges.

- In a button the icon stands before the word. A button with only an icon has an `aria-label` and a
  tooltip.
- In front of a page title the icon sits in an `EntityTile`. A person or workspace without a picture
  shows its initials in a tile of the same size.
- One icon means one thing everywhere: the same one in the rail, on the page and in the command
  palette.
- An icon next to its word is hidden from screen readers.

## Logo

There is no drawn mark. `BrandLogo` sets the first letter of the name in a `brand` tile, with the
name in plain type beside it. Give it a mark once there is one; do not draw a stand-in.

## Additions

The product draws a few things on its own pages rather than as shared parts. They are written up as
components here, because most SaaS products need them:

- `RecordTable`, `FilterMenu`, `SortMenu` and `KeyFigures` follow the admin's lists and its
  overview. `ColumnMenu` is new and works the same way.
- `MessageThread`, `NotificationList` and `FileCard` follow its messages, activity and files.
- `LineChart`, `BarChart`, `ShareBar` and `Sparkline` draw the `chart` colors. Each comes with a
  legend, a value on hover and a table for screen readers.
- The Foundations section shows the type, the heights, the colors and the sizes at work.
- `TableFilterRow`, `PlanComparison`, `UsageCard`, `PaymentMethod`, `InviteMembers`, `SessionList`,
  `AuthProviders` and `AuthShowcase` are new. `AuthLayout`, `OnboardingChecklist`, `PlanCards`,
  `ConnectorCard` and all the fields were drawn again and no longer follow the product's own.
- Blocks put the parts together, to copy rather than to import. All pages inside the app open the
  same way: a `PageHeader`, then blocks 24px apart, each with its title over its card. The people,
  companies and amounts in it are made up.
