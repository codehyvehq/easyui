---
name: checking-pixels
description:
  Check that examples look as they should, in light and dark, and update baseline pictures. Use
  after any change to a component, a token or a style, and when a visual test fails.
---

# Checking pixels

1. `pnpm test:visual` builds and compares all examples. For one, run `pnpm build`, then
   `pnpm --filter docs test:visual -g ' <name> looks'`.
2. For each failure, open the `-actual.png` and `-diff.png` in `apps/docs/test-results`.
3. Decide which it is:
   - **Not meant.** Fix the component. A token or a shared part can change examples you did not
     think of.
   - **Meant.** Run `pnpm --filter docs test:visual:update -g ' <name> looks'`, look at the new
     pictures in both themes, and say in your answer which changed and why.
   - **Every example fails.** This is not macOS, or the browser is another version. See
     `docs/testing.md`; do not update the pictures.
4. Look at the example at 375px wide too: `/preview.html?example=<name>`. Nothing may be cut off or
   scroll sideways.
