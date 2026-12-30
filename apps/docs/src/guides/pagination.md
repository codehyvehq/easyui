# Pagination

Numbered pages, for a list people jump around in.

## You provide

The numbers from `getPaginationRange`, each as a link.

## Parts

- `Pagination`: Page navigation for a long list. Give it an `aria-label` if there is more than one.
- `PaginationContent`: The row of page controls.
- `PaginationItem`: Wraps one control.
- `PaginationLink`: A page number or prev/next control.
- `PaginationPrevious`: "Previous" control. The label hides below `sm`.
- `PaginationNext`: "Next" control. The label hides below `sm`.
- `PaginationEllipsis`: Stands in for skipped page numbers.
