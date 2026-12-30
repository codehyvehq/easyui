---
name: easyui
description:
  Build product screens with the @codehyve/easyui React package. Use when a project imports or wants
  to use @codehyve/easyui, for pages, forms, tables, dialogs, navigation, charts, billing or sign-in
  screens.
---

# Building with Easy UI

1. Check the setup: `@codehyve/easyui` in `package.json`, and either
   `@import '@codehyve/easyui/tailwind.css'` after `@import 'tailwindcss'`, or
   `import '@codehyve/easyui/styles.css'`. Without Tailwind in the app, only the classes the
   components use exist, so style your own parts another way.
2. Find the component or pattern in [references/components.md](references/components.md). Look there
   before you build something yourself.
3. Read its props in `node_modules/@codehyve/easyui/dist/components/**/<name>.d.ts`. They match the
   installed version. Do not guess a prop.
4. For a whole page, start from the nearest block in [references/blocks.md](references/blocks.md).
   Blocks are code to copy and change; the package does not export them.

## Rules

- **One filled button in a view.** The rest are `outline` or `ghost`. `destructive` belongs inside
  the dialog that asks.
- **Tokens only.** `bg-surface`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`,
  `bg-danger-bg text-danger-ink`. Tailwind's own colors are off, and there is no need for `dark:`.
- **Type by role.** `text-page-title`, `text-section-title`, `text-body`, `text-description`,
  `text-meta`, `text-figure`.
- **Space.** 24px between blocks and at the page edge, 16px inside cards, 12px from a title to its
  card, 8px between controls.
- **Fields** go in `Field` with `FieldLabel`, `FieldControl` and `FieldError`, so names and errors
  are tied together.
- **Icons** come from `lucide-react`, with `aria-hidden` and `strokeWidth={1.75}`. A button with
  only an icon needs an `aria-label`.
- **Words** are plain and in sentence case. A button names its action, and the dialog before it uses
  the same verb. No "Are you sure?".
- **Status** is always a word with a color, never a color alone.
- **Links** use the router of the app through one `EasyUIProvider` at the root, from
  `@codehyve/easyui/inertia`, `@codehyve/easyui/next`, `@codehyve/easyui/react-router` or
  `@codehyve/easyui/tanstack-router`. The same file has `useCurrentPath` for menus and
  `useNavigateTo` for code. Another router gives its link to `LinkProvider`. Pass `href`, not
  `asChild` with a router link.
- **Server Components** may use the components, but functions such as `onClick` or `cell` come from
  a file with `'use client'`.
- **Types** of props are exported as `<Component>Props`.
- **Themes** are `data-theme="light"` or `"dark"` on `<html>`, or `applyTheme`.

## Example

```tsx
import {
  Button,
  Field,
  FieldControl,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  PageHeader,
} from '@codehyve/easyui';

export function NewWorkspace({ error }: { error?: string }) {
  return (
    <>
      <PageHeader title="New workspace" description="A place for one team and its files." />
      <form>
        <FieldGroup className="max-w-sm">
          <Field invalid={Boolean(error)}>
            <FieldLabel>Name</FieldLabel>
            <FieldControl>
              <Input name="name" autoComplete="organization" />
            </FieldControl>
            {error && <FieldError>{error}</FieldError>}
          </Field>
          <Button type="submit">Create workspace</Button>
        </FieldGroup>
      </form>
    </>
  );
}
```
