# EmptyState

What a list shows before it has anything.

## You provide

An icon, what is missing, one line on what will be here, and one button to start.

## Don't

- Use it when a filter finds nothing. Then offer to clear the filter: `ListStateView` does.

## Parts

- `EmptyState`: What a list, table or page shows when there is nothing in it yet: an icon, a title,
  one line of copy and at most one or two actions. Sits inside the card it replaces the content of;
  use `variant="dashed"` when it stands alone.
- `EmptyStateMedia`: The icon above the title, on a quiet tile. Pass a lucide icon as the child.
- `EmptyStateTitle`: What is empty, e.g. "No invoices yet". An `h3` by default; pass `as` to fit the
  page's outline, e.g. `h1` when the state is the whole page.
- `EmptyStateDescription`: One line on what will appear here, or how to start.
- `EmptyStateActions`: The call to action. One primary button, optionally one secondary.
