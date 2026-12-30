# DatePicker

A field that opens a calendar. `DateRangePicker` adds ready-made ranges, such as the last 30 days.

## You provide

A value, or `presets` for the choices people make most.

## Do

- In a list, put `DateRangePicker` right after the search, and let it be cleared with `clearLabel`.

## Parts

- `DatePicker`: A field that opens a calendar to choose one day. The popover closes on pick.
- `DateRangePicker`: A field that opens a menu of ranges, with a calendar behind "Custom range" in
  the same panel. A range of the menu applies at once, days of the calendar with "Apply".
