# NavRail

The app's navigation, drawn from a list of groups. It folds to icons, and to a sheet on phones.

## You provide

`groups`, `currentPath`, and `onSearch` for the command palette. It works inside an `AppShell`.

## Do

- Order the groups by how often they are used. Settings come last.

## Don't

- Put more links in the foot of the rail.

## Parts

- `NavRail`: The app's rail: the inset sidebar at its standard 16rem, collapsible to icons, with the
  area's menu under its header and an optional Search field. Every area draws its menu with it, so
  rows, spacing and the active row match wherever the user is. Links go through `LinkProvider`.
- `NavRailGroups`: The rail's menu groups, each under its label, with the current page's row active:
  the one whose href, tabs or `match` prefixes fit `currentPath` best, or the given `current` href.
- `NavRailLink`: One rail row: icon and label, its count when there is one, a tooltip when
  collapsed; closes the sheet on phones.
- `NavRailSearch`: A field-like button under the rail's header that runs `onSearch`; ⌘K is shown as
  its hint.
