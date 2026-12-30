# ContextMenu

The same actions as a row's menu, on right-click or a long press.

## You provide

An area as the trigger, and the items of the visible menu it mirrors.

## Don't

- Put anything here that a visible menu does not have too. Nobody would find it.

## Parts

- `ContextMenu`: Root of a menu opened by right-click or long-press on an area. Mirror its items in
  a visible menu too.
- `ContextMenuTrigger`: The area that opens the menu on right-click. Use `asChild` to keep your own
  element.
- `ContextMenuContent`: The floating menu surface, placed at the pointer.
- `ContextMenuGroup`: Groups related items for assistive tech.
- `ContextMenuLabel`: A quiet heading over a group of items.
- `ContextMenuItem`: One action. `variant="destructive"` for delete-style actions; `inset` aligns
  with checked items.
- `ContextMenuCheckboxItem`: An item that toggles on and off, with a check mark.
- `ContextMenuRadioGroup`: Groups radio items so exactly one is chosen.
- `ContextMenuRadioItem`: One choice in a radio group, with a dot when selected.
- `ContextMenuSeparator`: A hairline between groups.
- `ContextMenuShortcut`: A keyboard shortcut hint, pushed to the item's end.
- `ContextMenuSub`: Root of a nested submenu.
- `ContextMenuSubTrigger`: The item that opens a submenu, with a trailing chevron.
- `ContextMenuSubContent`: The submenu surface.
