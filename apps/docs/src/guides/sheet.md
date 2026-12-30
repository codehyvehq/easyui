# Sheet

A panel from the edge of the screen. The base of the drawers.

## You provide

A title, a body and a footer. Use `SideDrawer` for a record and `FormDrawer` for a form.

## Parts

- `Sheet`: Root of a panel that slides in from an edge of the viewport.
- `SheetTrigger`: The element that opens the sheet.
- `SheetClose`: Closes the sheet. Use `asChild` for a Cancel button.
- `SheetContent`: The sliding panel. Compose `SheetHeader`, `SheetBody` and `SheetFooter`.
- `SheetHeader`: Title and description at the top of the sheet.
- `SheetBody`: The scrolling middle of the sheet.
- `SheetFooter`: Action row pinned to the bottom of the sheet.
- `SheetTitle`: The sheet's accessible name.
- `SheetDescription`: Supporting copy under the title.
