# ToggleGroup

A set of toggles of which one, or several, are pressed.

## You provide

`type="single"` or `"multiple"`, an `aria-label`, and an item for each option.

## Do

- Use `SegmentedControl` instead when exactly one view is always on.

## Parts

- `ToggleGroup`: A set of toggles with one (`type="single"`) or many (`type="multiple"`) pressed.
  Arrow keys move between items. `outline` items join into one bordered control; `default` items sit
  apart.
- `ToggleGroupItem`: One option of a `ToggleGroup`. Inherits the group's variant and size.
