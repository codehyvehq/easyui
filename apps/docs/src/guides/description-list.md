# DescriptionList

The facts of a record: a name and a value on each line.

## You provide

A few pairs. `layout="grid"` puts the name over the value, in columns.

## Parts

- `DescriptionList`: Key/value pairs. `rows` puts the label beside the value; `grid` puts it above,
  in columns.
- `DescriptionItem`: One label and value pair.
- `DescriptionTerm`: The label. Tertiary ink; fixed width in the `rows` layout so values line up.
- `DescriptionDetails`: The value. Truncate long single-line values with `truncate`; wrap prose as
  is.
