# FilterMenu

The filters of a list behind one button, with how many are on.

## You provide

A `FilterPart` for each. The ones that are on stand in the table itself, under its column names: see
`TableFilterRow`.

## Do

- Search first, then the date, then this, then `SortMenu`, all in one row.
- Use `FilterTags` for the ones that are on only where there is no table, such as a grid of files.

## Parts

- `FilterMenu`: The filters of a list that has several, behind one button. An icon alone in a narrow
  `@container`.
- `FilterPart`: One filter of a `FilterMenu`: its name over its control.
- `FilterTags`: The filters that are on, for a list that is not a table, such as a grid of cards. A
  table shows its own.
