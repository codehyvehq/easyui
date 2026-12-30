# TableFilterRow

The filters that are on, between the column names and the first row.

## You provide

`filters` and `onClearFilters` on a `DataTable` or a `RecordTable`, which draw this row themselves.
Use `TableFilterRow` alone in a plain `Table`.

## Do

- Write a filter as its name and its value: "Status: Paid".
- Say with `filterSummary` how much is left.
- Keep the row when nothing matches, so the way back stays in the same place.

## Don't

- Put the filters in a second row over the table. Under the column names they read as part of what
  is shown.
