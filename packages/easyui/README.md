# @codehyve/easyui

React components, tokens and page patterns for SaaS products, in light and dark.

```sh
pnpm add @codehyve/easyui
```

With Tailwind CSS v4:

```css
@import 'tailwindcss';
@import '@codehyve/easyui/tailwind.css';
```

Without it:

```tsx
import '@codehyve/easyui/styles.css';
```

```tsx
import { Button } from '@codehyve/easyui';

export const Save = () => <Button>Save changes</Button>;
```

- The type is set in Inter, which the package does not carry. Load it in your page.
- Set `data-theme="dark"` or the class `dark` on `<html>` for dark.

## Your framework

Put `EasyUIProvider` around the app and every link goes through its router. It comes from
`@codehyve/easyui/inertia`, `@codehyve/easyui/next`, `@codehyve/easyui/react-router` or
`@codehyve/easyui/tanstack-router`, together with `useCurrentPath` and `useNavigateTo`. For another
router, give its link to `LinkProvider`.

```tsx
import { EasyUIProvider } from '@codehyve/easyui/inertia';

createInertiaApp({ withApp: (app) => <EasyUIProvider>{app}</EasyUIProvider> });
```

React 19 is needed.

## TypeScript and ES modules

- Written in TypeScript. The types come with the package, in strict mode, and an editor opens the
  source of what you import.
- Standard ES modules in ES2022, one for each part, so a bundler leaves out what you do not use.
- Works with `moduleResolution` set to `bundler`, `nodenext`, `node16` or `node10`.
- `require('@codehyve/easyui')` works too, in Node 22.12 and later.
