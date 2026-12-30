# InputGroup

A field with an icon, a unit or a small button inside its border.

## You provide

One `InputGroupInput`, and an addon at the start, at the end or both.

## Parts

- `InputGroup`: A field with addons inside its border: icons, text such as `https://`, or small
  buttons. Put one `InputGroupInput` in it and any number of `InputGroupAddon`s.
- `InputGroupAddon`: Content at the start or end of an `InputGroup`. Clicking it focuses the input.
- `InputGroupButton`: A small button inside an addon. Defaults to a ghost `icon-xs` button.
- `InputGroupInput`: The text input of an `InputGroup`. The group draws the border and focus ring.
- `InputGroupText`: Plain text inside an addon, such as a unit, currency or URL prefix.
