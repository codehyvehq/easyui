# Testing

| Test    | Where                                     | Proves                                                          |
| ------- | ----------------------------------------- | --------------------------------------------------------------- |
| Unit    | `packages/easyui/tests`                   | What a component does for the person who uses it                |
| Router  | `packages/easyui/tests/adapters.test.tsx` | That each adapter works with the real router                    |
| Server  | `packages/easyui/tests/ssr.test.tsx`      | That a server and the browser draw the same HTML                |
| Types   | `packages/easyui/tests/types.test.tsx`    | That props are exported, and mistakes do not compile            |
| Package | `packages/easyui/tests/package`           | That the packed package works in an app, in TypeScript and Node |
| Visual  | `apps/docs/tests/visual.spec.ts`          | That every example looks as before, light and dark              |
| Site    | `apps/docs/tests/site.spec.ts`            | That the home page, docs and blocks work, also on a phone       |

Find things by role and name, as a person would, and never by class. Test what happens, not how.

## Pictures

`pnpm test:visual` draws each example and compares it with `apps/docs/tests/baselines`. No pixel may
differ. The README shows some of these pictures and its banner is one of them, so they stay true to
the components.

The first time, install the browser with `pnpm --filter docs exec playwright install chromium`.

The pictures were made on macOS. Other systems draw letters differently, so the check on GitHub does
not compare them. On another system, make your own set from `main` first, compare your branch with
it, and leave the set out of your commit.
