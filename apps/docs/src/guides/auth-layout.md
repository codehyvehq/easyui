# AuthLayout

The page around every form outside the app: signing in and up, a lost password, a code, an
invitation.

## You provide

A `logo`, an `AuthHeading`, the form, a line `below` it with the way to the other page, and the
legal links in `footer`.

## Do

- One card in the middle for a single step. Split the page with an `AuthShowcase` as `aside` for
  signing in and up.
- Fields and buttons are `xl`, and the button that goes on is as wide as the form.
- Offer the ways in without a password first, with `AuthProviders`.

## Don't

- Show a menu or a second task. There is one thing to do here.

## Parts

- `AuthLayout`: The page around every form outside the app: signing in and up, a lost password, a
  code, an invitation. The logo, one card in the middle, the way to the other page under it, and the
  legal links at the foot. With `aside` the page is split, the form at the start and the product
  beside it. Use the split page for signing up and in, and the card for every step after that.
- `AuthHeading`: The top of every auth page: what it is, and one line on what it asks for.
- `AuthLink`: A link in the text around an auth form, through `LinkProvider`.
- `AuthProviders`: The ways in without a password, then a line between them and the form.
- `AuthShowcase`: The panel beside the form of a split `AuthLayout`: the promise, a piece of the
  product, and what is in it.
- `GoogleMark`: Google's mark, in its own colors, as its rules ask.
