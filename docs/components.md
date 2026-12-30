# Writing a component

Look first for one that already does the job, or nearly does:
`skills/easyuikit/references/components.md` lists them all.

## The parts

1. `packages/easyuikit/src/components/{ui,patterns,charts}/<name>.tsx`, exported from `index.ts`.
2. A test of its behavior in `packages/easyuikit/tests`.
3. `apps/docs/src/examples/<name>.tsx`: one example, `export default Demo`, with neutral sample data
   and imports from `easyuikit` only.
4. `apps/docs/src/guides/<name>.md`: one sentence on what it is, then "You provide", "Do", "Don't".
5. An entry in `apps/docs/src/catalog.ts`, in its section and group, with the size of the example.
   What `ui` and `charts` hold stands in Components, what `patterns` holds in Patterns.
6. `pnpm generate`, then new pictures with `pnpm --filter docs test:visual:update`.

## A block instead

A whole page, or a larger piece with sample content, is a block: code to copy, not an export. It
needs no test or prop, only `apps/docs/src/blocks/<name>.tsx`, a guide, an entry in the Blocks
section and step 6. Build it from what the package exports. If it needs a part of its own that
others would use, make that part a component first.

## The rules

- Take the props of the element you draw, pass the rest on, and merge `className` last with `cn`.
- Export the type of the props of every part as `<Part>Props`.
- Draw links with `AppLink`, and write numbers and dates with `useLocale`.
- Mark each part with `data-slot`. Use `cva` for variants, and export them if others need the look.
- Add `'use client'` when the file has state, effects, context, handlers or a Radix part other than
  `Slot`. Leave it out otherwise, so that servers can draw it and call its variants.
- Colors, sizes, corners, shadows and times come from tokens. A new one goes in `tokens.css`, for
  light and dark, and its name in `lib/utils.ts` if `cn` has to know it.
- Fields share one frame, `components/ui/control.ts`, so all of them line up.
- Everything works with the keyboard, has a name for a screen reader and a visible focus.
- Controls keep their height at every width. Long text is cut; amounts and dates are not.
- Give each prop a comment that says what it does. The docs show it.
