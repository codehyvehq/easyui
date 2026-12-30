# BrandLogo

The brand of a workspace or the app: its logo, or its initial and its name.

## You provide

`name`, and a `logo` or `icon` for light and for dark.

## Parts

- `BrandLogo`: A brand's logo: its uploaded logo, else the `BrandMark` and its name.
- `BrandMark`: A brand's mark: its icon, else its initial on an accent square. Sized by its
  container (`className`, default `size-7`), so it fits a rail row or a page header alike.
  `decorative` hides it from assistive technology, for when the brand's name is written beside it.
- `ThemedImage`: An image for the current theme: the light file in light mode, the dark one under
  `.dark`. When only one is given it shows in its theme only; pair it with a fallback for the other.
