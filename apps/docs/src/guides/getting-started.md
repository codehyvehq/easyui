## Install

```sh
pnpm add easyuikit
```

React 19 is a peer dependency. The components need the style sheet once, at the root of the app.

**With Tailwind CSS v4**, import the design system after Tailwind. Your own classes then use the
same tokens: `bg-surface`, `text-ink-2`, `rounded-card`.

```css
@import 'tailwindcss';
@import 'easyuikit/tailwind.css';
```

**Without Tailwind**, import the compiled file.

```tsx
import 'easyuikit/styles.css';
```

## Load the fonts

The type is set in Inter, with Hind Siliguri for Bangla. The package does not carry the files, so
load them in the page or host them yourself. Without them the system font is used.

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600&family=Inter:opsz,wght@14..32,400..600&display=swap"
/>
```

## Use it

```tsx
import { Button, PageHeader } from 'easyuikit';
import { PlusIcon } from 'lucide-react';

export function Invoices() {
  return (
    <PageHeader
      title="Invoices"
      description="Everything you have sent, and what is still open."
      actions={
        <Button>
          <PlusIcon aria-hidden strokeWidth={1.75} />
          Create invoice
        </Button>
      }
    />
  );
}
```

## Light and dark

Set `data-theme="light"` or `data-theme="dark"` on `<html>`, or the class `dark`. Every token
changes with it. `applyTheme` does it for you, follows the device with `'system'`, and can keep the
choice in a cookie.

```tsx
import { applyTheme } from 'easyuikit';

applyTheme('system', 'theme');
```

## Your framework

Every link of the kit goes through your router once `EasyUIProvider` is around the app. There is one
for each of these, and all of them export the same three names:

| Framework                          | Import from                 |
| ---------------------------------- | --------------------------- |
| Inertia                            | `easyuikit/inertia`         |
| Next.js, App Router                | `easyuikit/next`            |
| React Router                       | `easyuikit/react-router`    |
| TanStack Router and TanStack Start | `easyuikit/tanstack-router` |

- `EasyUIProvider` sets the link. Its `locale`, such as `de-DE`, sets how numbers and dates are
  written; without it they are written in `en-US`.
- `useCurrentPath()` gives the page that is open, for `NavRail` and the other menus.
- `useNavigateTo()` gives a function that opens a page, for `onSelect` of `NavCommandPalette`.

Other sites, `mailto:`, `#hash`, downloads and links with a `target` stay plain links.

### Inertia

```tsx
import { createInertiaApp } from '@inertiajs/react';
import { EasyUIProvider } from 'easyuikit/inertia';

createInertiaApp({
  withApp: (app) => <EasyUIProvider>{app}</EasyUIProvider>,
});
```

With your own `setup`, as in Inertia 2, put it around `<App {...props} />` there, and in the file
for server rendering too.

### Next.js

```tsx
import 'easyuikit/styles.css';
import type { ReactNode } from 'react';
import { EasyUIProvider } from 'easyuikit/next';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <EasyUIProvider>{children}</EasyUIProvider>
      </body>
    </html>
  );
}
```

Components can be used in Server Components. Pass functions, such as `onClick` or the `cell` of a
table column, from a file with `'use client'`. `useCurrentPath` gives the path without the query, so
pages can stay static.

### React Router

```tsx
import { Outlet } from 'react-router';
import { EasyUIProvider } from 'easyuikit/react-router';

export default function Root() {
  return (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  );
}
```

### TanStack Router

```tsx
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { EasyUIProvider } from 'easyuikit/tanstack-router';

export const Route = createRootRoute({
  component: () => (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  ),
});
```

### Any other

Without a router, as in Astro or a plain Vite app, there is nothing to do: links load the page. For
any other router, give its link to `LinkProvider`.

```tsx
import type { ReactNode } from 'react';
import { LinkProvider, LocaleProvider, type LinkComponentProps } from 'easyuikit';
import { Link } from 'your-router';

const RouterLink = ({ href, ...props }: LinkComponentProps) => <Link to={href} {...props} />;

export const Providers = ({ children }: { children: ReactNode }) => (
  <LinkProvider component={RouterLink}>
    <LocaleProvider locale="en-GB">{children}</LocaleProvider>
  </LinkProvider>
);
```

## Server rendering

A server and the browser draw the same HTML. What only a browser knows, such as a closed sidebar or
which day is today, follows right after. Give `Calendar` a `defaultMonth` when a server draws it, as
the server can be in another month than the reader.

## TypeScript

The types come with the package. The props of each component are exported under its name:
`ButtonProps`, `DialogContentProps`. `DataTable` takes the type of a row from `data`, and its
columns are `DataTableColumn<Invoice>`.
