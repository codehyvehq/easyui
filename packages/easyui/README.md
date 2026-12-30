# easyui

React components, tokens and page patterns for SaaS products, in light and dark.

```sh
pnpm add easyui
```

With Tailwind CSS v4:

```css
@import 'tailwindcss';
@import 'easyui/tailwind.css';
```

Without it:

```tsx
import 'easyui/styles.css';
```

```tsx
import { Button } from 'easyui';

export const Save = () => <Button>Save changes</Button>;
```

- The type is set in Inter, which the package does not carry. Load it in your page.
- Set `data-theme="dark"` or the class `dark` on `<html>` for dark.

## Your framework

Put `EasyUIProvider` around the app and every link goes through its router. It comes from
`easyui/inertia`, `easyui/next`, `easyui/react-router` or `easyui/tanstack-router`, together with
`useCurrentPath` and `useNavigateTo`. For another router, give its link to `LinkProvider`.

```tsx
import { EasyUIProvider } from 'easyui/inertia';

createInertiaApp({ withApp: (app) => <EasyUIProvider>{app}</EasyUIProvider> });
```

React 19 is needed. The package is ESM only.
