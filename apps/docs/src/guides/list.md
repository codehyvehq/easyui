# List

Rows in one card, each with something before it, a name and a line, and something after it.

## You provide

The rows. Keep one height for all of them and cut long text.

## Parts

- `List`: Rows of items, grouped in one card or as separate cards.
- `ListItem`: One row with leading, content and trailing slots. With `asChild` the child element is
  the row.
- `ListItemLeading`: The leading slot: an icon, avatar or logo. Icons sit in tertiary ink.
- `ListItemContent`: Title and description, stacked. Truncates instead of wrapping.
- `ListItemTitle`: The row's name.
- `ListItemDescription`: One line of secondary detail.
- `ListItemTrailing`: The trailing slot: meta text, a badge, a switch or a row menu.
- `ListLoadMore`: The last row of a list that loads in batches: `LoadMore` as a list row. It takes
  the grouped divider, or sits bare under separate cards. Render it after the last `ListItem`. For
  infinite scroll in a fixed area, cap a wrapper around the list (`max-h-96 overflow-y-auto`).
