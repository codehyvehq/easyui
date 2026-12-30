# SegmentedControl

Two to five views of the same thing. One is always on.

## You provide

One word for each. `count` for how many there are.

## Parts

- `SegmentedControl`: Two to five mutually exclusive views or filters as joined buttons, such as a
  period or a status filter. Exactly one segment is always chosen; a raised pill slides to it, as on
  pill tabs, and a row too narrow for every segment scrolls to show it. Built on Radix ToggleGroup.
- `SegmentedControlItem`: One segment. Pass `count` to show a tally beside the label.
