# Table

Rows and columns, inside a card.

## You provide

The rows. The cell that names the row is `tone="primary"`, an amount is `numeric`, a date is
`tone="quiet"`.

## Do

- Use `RecordTable` for a list of records that must work on a phone, and `DataTable` to sort and
  select.

## Don't

- Give a table without rows. Show an `EmptyState` in the card.

## Parts

- `Table`: A data table inside a horizontally scrollable container. Place it inside a card.
- `TableHeader`: The table head: a quiet strip that sets the names of the columns apart from the
  rows. `sticky` pins it to the top of a height-capped `Table` (`containerClassName`) while the rows
  scroll under it.
- `TableBody`: The table body. The last row drops its bottom line so the card edge closes it.
- `TableFooter`: Totals or summary rows under the body.
- `TableHead`: A header cell: meta-sized, tertiary ink, never wraps. `pinned` keeps it in view.
- `TableRow`: A row. Hover is a quiet plate; `data-state="selected"` tints it with the brand; a row
  holding an open control (`aria-expanded="true"`) keeps the hover plate. The tint lives in
  `--row-tint` so pinned cells can paint it over their opaque background.
- `TableCell`: A body cell at the height of the table's `density`. `pinned` keeps it in view.
- `TableCaption`: A caption under the table. Prefer a heading outside the card when the table needs
  a title.
- `TableLoadMore`: The last row of a table that loads in batches: `LoadMore` in a full-width cell.
  Render it after `TableBody`, inside `Table`.
- `TableExpandTrigger`: The chevron that opens a row's detail. Put it in the first cell, point
  `aria-controls` at the `TableExpandedRow`'s `id`, and render that row right after this one while
  `expanded`.
- `TableGroupRow`: Names the rows under it, in a table that is split by month, status or owner.
- `TableExpandedRow`: The detail under an expanded row, across every column on a sunken plate. Its
  content stays in view when the table is scrolled sideways.
