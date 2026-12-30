# Dialog

A small panel over the page, for something that has to be finished first.

## You provide

A title always, one task, and the action at the right of the footer.

## Do

- Use `FormDialog` for a form. It adds the breadcrumb and warns before unsaved work is lost.

## Parts

- `Dialog`: Root of a modal dialog. Control it with `open` / `onOpenChange` or leave it
  uncontrolled.
- `DialogTrigger`: The element that opens the dialog. Use `asChild` with a `Button`.
- `DialogClose`: Closes the dialog. Use `asChild` for a Cancel button in the footer.
- `DialogCloseButton`: The ghost × button with a "Close · Esc" tooltip. `DialogContent` renders it
  in the corner and the Modal header renders it at the end of the row.
- `DialogContent`: The dialog panel, centred over a scrim, with an optional corner close button.
- `DialogHeader`: Title and description stack at the top of the panel.
- `DialogFooter`: Action row on a tinted strip pinned to the panel's bottom edge. Buttons stack on
  phones and sit right-aligned from `sm` up. Keep it the last child of the panel (or of a form that
  is).
- `DialogTitle`: The dialog's accessible name. Always render one, `sr-only` if the design has no
  title.
- `DialogDescription`: One or two lines of supporting copy under the title.
