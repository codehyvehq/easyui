# Breadcrumb

Where a page is, from the top of the app down.

## You provide

The pages above as links, and the current one as `BreadcrumbPage`.

## Parts

- `Breadcrumb`: The trail from the top of the app to the current page.
- `BreadcrumbList`: The ordered list of crumbs.
- `BreadcrumbItem`: One crumb: a link or the current page.
- `BreadcrumbLink`: A link to an ancestor page. Goes through `LinkProvider`.
- `BreadcrumbPage`: The current page. Not a link.
- `BreadcrumbSeparator`: The divider between crumbs. A chevron unless you pass children.
- `BreadcrumbEllipsis`: Stands in for collapsed middle crumbs. Wrap it in a dropdown trigger to
  reveal them.
