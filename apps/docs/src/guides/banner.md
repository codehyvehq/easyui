# Banner

One line over the whole app: a trial that ends, planned downtime, being signed in as someone else.

## You provide

One sentence and at most one `BannerAction`. `AnnouncementBanner` remembers that it was closed;
`ImpersonationBanner` cannot be closed.

## Don't

- Show two at once.

## Parts

- `Banner`: A full-width strip above the app shell for page-wide news: a trial ending, an outage,
  being signed in as someone else (`tone="inverse"`). One line; put a `BannerAction` after the copy.
- `BannerAction`: The one link-styled action in a `Banner`, e.g. "Upgrade" or "Return to admin". Use
  `asChild` to render a link.
- `ImpersonationBanner`: The slim navy bar an operator sees while signed in as someone else: whose
  account it is and the way back. It cannot be dismissed.
