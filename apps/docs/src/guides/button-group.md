# ButtonGroup

Joins related buttons, or a button and its menu, into one control.

## You provide

Two to four `outline` buttons, or a `SplitButton` with the main action and a `SplitButtonMenu`.

## Do

- Give both halves of a `SplitButton` the same `variant` and `size`.
- Use `SplitButton` when one action is meant nine times out of ten and the rest are variants of it.

## Don't

- Join actions that have nothing to do with each other.

## Parts

- `ButtonGroup`: Joins related buttons (and inputs) into one control: shared edges, outer corners
  only. Best with `outline` buttons; put a `ButtonGroupSeparator` between filled ones.
- `ButtonGroupSeparator`: A thin divider between filled buttons in a `ButtonGroup`.
- `ButtonGroupText`: A non-interactive label segment in a `ButtonGroup`, e.g. a prefix or a count.
- `SplitButton`: An action and the menu of its variants, built like a `ButtonGroup`: two buttons
  with one outline, square inner corners and a thin line between them. Put the action `Button` in
  it, then a `SplitButtonMenu` of the same `variant` and `size`. Each half has its own hover and
  focus.
- `SplitButtonMenu`: The chevron of a `SplitButton`: it opens the same menu a row's `RowActionsMenu`
  does, with the same items, width and dialog focus.
