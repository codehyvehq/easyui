## Install

```sh
pnpm add @codehyve/easyui
```

React 19 is a peer dependency. The components need the style sheet once, at the root of the app.

**With Tailwind CSS v4**, import the design system after Tailwind. Your own classes then use the
same tokens: `bg-surface`, `text-ink-2`, `rounded-card`.

```css
@import 'tailwindcss';
@import '@codehyve/easyui/tailwind.css';
```

**Without Tailwind**, import the compiled file.

```tsx
import '@codehyve/easyui/styles.css';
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
import { Button, PageHeader } from '@codehyve/easyui';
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

## What to read next

- [Frameworks](/docs/frameworks): links, the current page and server rendering in Inertia, Next.js,
  React Router and TanStack.
- [Theming](/docs/theming): light and dark, accents and your own values.
- [Foundations](/foundations): how to write, color, space and arrange a screen.
- [Blocks](/blocks): whole pages to copy and change.
