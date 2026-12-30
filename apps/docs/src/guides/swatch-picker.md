# SwatchPicker

One color out of a fixed set, for a label or a calendar.

## You provide

A `label` for each swatch. Its name is what a screen reader says.

## Parts

- `SwatchPicker`: A row of colour swatches, one of which is chosen: an accent, a label colour, a
  calendar colour. Built on Radix RadioGroup, so Tab enters the row and arrow keys move and choose.
  Name the group with `aria-label` or `aria-labelledby`.
- `SwatchPickerItem`: One swatch: a filled circle that shows a check and a ring in its own colour
  once chosen. The chosen style keys off `aria-checked`, since the tooltip trigger takes over
  `data-state`.
