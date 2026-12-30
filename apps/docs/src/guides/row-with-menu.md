# RowWithMenu

A row with its actions behind ⋯, and the same ones on right-click.

## You provide

`items` and a `menuLabel` that names the row.

## Parts

- `RowWithMenu`: A list row with its actions behind a ⋯ button that appears on hover or focus (or
  always, with `menuVisibility="always"`), and the same actions on right-click. Give it `onClick` to
  open the record; the menu never triggers it.
- `RowActionsMenu`: A row's "More actions" button: an ellipsis that opens the actions. Inside a
  `RowWithMenu` it shows while the row is hovered or focused, or the menu is open, unless the row
  shows it always. Clicks on it never reach the row.
- `RowContextMenu`: Opens the same actions on right-click, at the pointer. Without items the browser
  menu stays.
- `SplitButtonMenu`: The chevron of a `SplitButton`: it opens the same menu a row's `RowActionsMenu`
  does, with the same items, width and dialog focus.
- `MenuButton`: A primary button that opens a choice of actions, for a page that can add more than
  one thing.
