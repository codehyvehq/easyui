Every link of the kit goes through your router once `EasyUIProvider` is around the app. There is one
for each of these, and all of them export the same three names:

| Framework                          | Import from                        |
| ---------------------------------- | ---------------------------------- |
| Inertia                            | `@codehyve/easyui/inertia`         |
| Next.js, App Router                | `@codehyve/easyui/next`            |
| React Router                       | `@codehyve/easyui/react-router`    |
| TanStack Router and TanStack Start | `@codehyve/easyui/tanstack-router` |

- `EasyUIProvider` sets the link. Its `locale`, such as `de-DE`, sets how numbers and dates are
  written; without it they are written in `en-US`.
- `useCurrentPath()` gives the page that is open, for `NavRail` and the other menus.
- `useNavigateTo()` gives a function that opens a page, for `onSelect` of `NavCommandPalette`.

Other sites, `mailto:`, `#hash`, downloads and links with a `target` stay plain links.

## Inertia

```tsx
import { createInertiaApp } from '@inertiajs/react';
import { EasyUIProvider } from '@codehyve/easyui/inertia';

createInertiaApp({
  withApp: (app) => <EasyUIProvider>{app}</EasyUIProvider>,
});
```

With your own `setup`, as in Inertia 2, put it around `<App {...props} />` there, and in the file
for server rendering too.

## Next.js

```tsx
import '@codehyve/easyui/styles.css';
import type { ReactNode } from 'react';
import { EasyUIProvider } from '@codehyve/easyui/next';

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

## React Router

```tsx
import { Outlet } from 'react-router';
import { EasyUIProvider } from '@codehyve/easyui/react-router';

export default function Root() {
  return (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  );
}
```

## TanStack Router

```tsx
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { EasyUIProvider } from '@codehyve/easyui/tanstack-router';

export const Route = createRootRoute({
  component: () => (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  ),
});
```

## Any other

Without a router, as in Astro or a plain Vite app, there is nothing to do: links load the page. For
any other router, give its link to `LinkProvider`.

```tsx
import type { ReactNode } from 'react';
import { LinkProvider, LocaleProvider, type LinkComponentProps } from '@codehyve/easyui';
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

Every strict check passes, and `moduleResolution` can be `bundler`, `nodenext`, `node16` or
`node10`. Go to definition opens the source, which is in the package.

## ES modules

The package is standard ES modules in ES2022, one for each part, so a bundler leaves out what you do
not use. Node loads it as it is, and `require('@codehyve/easyui')` works in Node 22.12 and later.
