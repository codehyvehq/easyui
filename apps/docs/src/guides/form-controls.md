# FormControls

Every kind of field side by side. They share one frame: the same height, border, corner, text and
focus.

## You provide

One `size` for all the fields of a form. `md` (32px) in the app, `xl` (40px) on sign-in and public
pages.

## Do

- Put any two of them beside each other: they stand level.
- Give a field the width of what it takes. A code or a number is short, an address is long.

## Don't

- Style a field by hand. If a frame is missing a state, add it to `control.ts`, and every field has
  it.
