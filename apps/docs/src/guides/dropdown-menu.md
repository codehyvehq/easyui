# DropdownMenu

A menu of actions opened from a button.

## You provide

A trigger with `asChild`, and items grouped by what they touch. An icon before every item or before
none.

## Do

- Put the destructive item last, under a separator, with `variant="destructive"`.
- End an item with "…" when it opens a dialog.

## Don't

- Hide the main action of a page in a menu.

## Parts

- `DropdownMenu`: Root of a menu of actions opened from a button.
- `DropdownMenuTrigger`: The button that opens the menu. Use `asChild` with a `Button`.
- `DropdownMenuContent`: The floating menu surface.
- `DropdownMenuGroup`: Groups related items for assistive tech.
- `DropdownMenuLabel`: A quiet heading over a group of items.
- `DropdownMenuItem`: One action. `variant="destructive"` for delete-style actions; `inset` aligns
  with checked items.
- `DropdownMenuCheckboxItem`: An item that toggles on and off, with a check mark.
- `DropdownMenuRadioGroup`: Groups radio items so exactly one is chosen.
- `DropdownMenuRadioItem`: One choice in a radio group, with a dot when selected.
- `DropdownMenuSeparator`: A hairline between groups.
- `DropdownMenuShortcut`: A keyboard shortcut hint, pushed to the item's end.
- `DropdownMenuSub`: Root of a nested submenu.
- `DropdownMenuSubTrigger`: The item that opens a submenu, with a trailing chevron.
- `DropdownMenuSubContent`: The submenu surface. It opens beside its row, and on phones, where there
  is no room beside it, over the menu and below the row.
- `DropdownMenuSegments`: One row with a choice between a few icons, drawn as a small segmented
  control. Its segments are items of the menu, so the arrow keys reach them, and choosing one leaves
  the menu open.
