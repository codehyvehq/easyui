---
name: adding-a-component
description:
  Add or change a component, pattern or chart in packages/easyui, with its test, example, guide and
  pictures, or a block (a whole page to copy) in the docs site. Use for any new export, prop,
  variant, page example or fix.
---

# Adding a component

A whole page to copy is a block: follow "A block instead" in `docs/components.md`, then steps 6, 7
and 9.

1. Read `docs/components.md`. Search `skills/easyui/references/components.md` for one that already
   does the job, and extend it if one does.
2. Read the nearest component of the same kind and copy its shape.
3. Write a test in `packages/easyui/tests` for what a person can do with it. Run
   `pnpm --filter @codehyve/easyui test` and see it fail for the right reason.
4. Write the component. Export it and its `<Name>Props` from `src/index.ts`. Make the test pass.
5. Add the example, the guide and the entry, in its section and group, in
   `apps/docs/src/catalog.ts`.
6. Run `pnpm generate`.
7. Follow the `checking-pixels` skill.
8. Add a changeset: `.changeset/<some-name>.md` with `'@codehyve/easyui': minor` for something new,
   `patch` for a fix, and one sentence for the people who use the kit.
9. Run `pnpm ci:checks`.
