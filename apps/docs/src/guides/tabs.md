# Tabs

Views that take turns in one place on a page.

## You provide

Short names. `pill` inside a card, `underline` for a page.

## Do

- Use `LinkTabs` or `PageTabs` when each tab has its own address.

## Parts

- `Tabs`: Root of a set of views that share one place on the page.
- `TabsList`: The row of tab triggers. `variant`: `pill` (a segmented plate), `underline` (a page
  tab row) or `plate` (a grey plate behind the active tab that slides with the bar; for record pages
  and side panels).
- `TabsTrigger`: One tab. Styled by its list's variant and size.
- `TabsContent`: The panel for one tab.
