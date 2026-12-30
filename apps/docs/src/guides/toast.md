# Toast

Says that something was done, then leaves. Mount `Toaster` once and call `toast()` from anywhere.

## You provide

A short title in the past tense, and Undo when it can be undone.

## Do

- `toast.success`, `toast.error` and `toast.loading`; the same `id` turns one into the other.

## Don't

- Put an error of a form in a toast. It belongs beside its field.

## Parts

- `Toast`: The toast surface on its own: glyph, title, optional description, action and close. The
  `Toaster` renders these for you; use it directly only for static previews.
- `Toaster`: Renders the toast queue: a stack in the bottom-right corner that fans out on hover or
  focus. Hovering pauses every timer, a toast can be swiped right or closed with Escape, and motion
  collapses to fades under reduced motion. A bar at the bottom of the page raises the stack by
  setting `--toast-inset-bottom` to its height on the root element, and a box in the same corner
  `--toast-inset-box`. Mount it once near the root, then call `toast()`.
