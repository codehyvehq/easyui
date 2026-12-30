# DataTable

A table that sorts, selects, hides columns and pages, with its tools in one row above it.

## You provide

`columns` with a `sortValue` where sorting makes sense, `data` and `getRowId`. For data on a server,
set `manualSort` and `manualPagination`.

## Do

- Give one column `tone="primary"`: the one that names the row. Dates are `quiet`, and amounts are
  aligned at the end.
- Put what can be done with a selection in `selectionActions`. It takes the place of the column
  names, so no row moves.
- Put what can be done with one row in `rowActions`, always in sight.

## Don't

- Color a whole row for its status. The badge says it.
