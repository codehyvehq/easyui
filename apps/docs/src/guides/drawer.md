# Drawer

A panel from the bottom, for phones. It can be dragged down to close.

## You provide

Short content, with the main button in reach of a thumb.

## Parts

- `Drawer`: Root of a bottom sheet: a modal panel that rises from the bottom edge. Built on Dialog.
- `DrawerTrigger`: The element that opens the drawer.
- `DrawerClose`: Closes the drawer. Use `asChild` for a Cancel button.
- `DrawerContent`: The rising panel with a grab handle. Drag the handle or header down to dismiss;
  Escape, the scrim and `DrawerClose` also close it.
- `DrawerHeader`: Title and description; also a drag area.
- `DrawerBody`: The scrolling middle of the drawer.
- `DrawerFooter`: Action row at the bottom. Buttons stack full-width, which suits thumbs.
- `DrawerTitle`: The drawer's accessible name.
- `DrawerDescription`: Supporting copy under the title.
