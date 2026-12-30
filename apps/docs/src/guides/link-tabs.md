# LinkTabs

Tabs that are pages: each has its own address.

## You provide

A `LinkTab` for each page, with `active` on the current one.

## Parts

- `LinkTabs`: A tab row whose tabs are separate pages (each has its own URL). Looks like `TabsList`
  but renders a `<nav>` of links. Defaults to the `underline` variant; `plate` adds the grey plate
  and sliding bar. Give it an `aria-label`.
- `LinkTab`: One link in a `LinkTabs` row. Pass `active` for the current page.
