# Menubar

A bar of menus, for an editor with more commands than a toolbar holds.

## You provide

Two to six menus with one-word names.

## Don't

- Use it to navigate between pages.

## Parts

- `Menubar`: A horizontal bar of menus, as in a desktop app or an editor toolbar.
- `MenubarMenu`: One menu in the bar: a trigger plus its content.
- `MenubarTrigger`: The label in the bar that opens a menu.
- `MenubarContent`: The floating menu surface under a trigger.
- `MenubarGroup`: Groups related items for assistive tech.
- `MenubarLabel`: A quiet heading over a group of items.
- `MenubarItem`: One action. `variant="destructive"` for delete-style actions; `inset` aligns with
  checked items.
- `MenubarCheckboxItem`: An item that toggles on and off, with a check mark.
- `MenubarRadioGroup`: Groups radio items so exactly one is chosen.
- `MenubarRadioItem`: One choice in a radio group, with a dot when selected.
- `MenubarSeparator`: A hairline between groups.
- `MenubarShortcut`: A keyboard shortcut hint, pushed to the item's end.
- `MenubarSub`: Root of a nested submenu.
- `MenubarSubTrigger`: The item that opens a submenu, with a trailing chevron.
- `MenubarSubContent`: The submenu surface.
