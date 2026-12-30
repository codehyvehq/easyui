## Light and dark

Set `data-theme="light"` or `data-theme="dark"` on `<html>`, or the class `dark`. Every token
changes with it. `applyTheme` does it for you, follows the device with `'system'`, and can keep the
choice in a cookie.

```tsx
import { applyTheme } from '@codehyve/easyui';

applyTheme('system', 'theme');
```

## Accent

`data-accent` on `<html>`, or on one part of a page, changes the accent: links, chosen things and
progress. There is `blue`, `slate`, `green`, `teal`, `cyan`, `sky`, `indigo`, `violet`, `purple`,
`fuchsia`, `pink`, `rose`, `orange` and `amber`, each for light and dark. Main buttons keep their
own color, `action`, unless you tie it to the accent.

```css
[data-accent] {
  --color-action: var(--color-brand);
  --color-action-hover: var(--color-brand-deep);
}
```

## Your own values

Every color, corner, shadow and size is a CSS variable, so you change it in one place, after the
import. Set the colors for light and for dark.

```css
@import 'tailwindcss';
@import '@codehyve/easyui/tailwind.css';

:root {
  --color-brand: #0f766e;
  --radius-control: 6px;
}

:root[data-theme='dark'] {
  --color-brand: #2dd4bf;
}
```

[Foundations](/foundations) says what each token is for.
