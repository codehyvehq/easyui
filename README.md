# Easy UI

React components, tokens and page patterns for the software people work in all day: the admin panel,
the settings, the billing, the sign-in page and the public site of a SaaS product. In light and
dark, written in TypeScript.

- **Components** from a button to a data table with filters, sorting and pages.
- **Patterns** such as the app shell, page headers, plans, invitations, sessions and checklists.
- **Charts** that a screen reader can read.
- **22 blocks** to copy: whole pages from sign-in to billing, and larger tables and forms.
- **Any React framework**: Inertia, Next.js, React Router and TanStack have their own entry point.
- **Tokens** for Tailwind CSS v4, and a compiled style sheet for apps without it.

## Use it

```sh
pnpm add @codehyve/easyui
```

```css
/* With Tailwind CSS v4 */
@import 'tailwindcss';
@import '@codehyve/easyui/tailwind.css';
```

```tsx
// Without Tailwind
import '@codehyve/easyui/styles.css';
```

```tsx
import { Button } from '@codehyve/easyui';

export const Save = () => <Button>Save changes</Button>;
```

The guides say more: [getting started](apps/docs/src/guides/getting-started.md),
[frameworks](apps/docs/src/guides/frameworks.md) and [theming](apps/docs/src/guides/theming.md).

## How it is organized

| Level           | What it is                                           | How you use it  |
| --------------- | ---------------------------------------------------- | --------------- |
| **Foundations** | Type, colors, elevation and sizes                    | Tokens          |
| **Components**  | One control or element: `Button`, `DataTable`        | Import it       |
| **Patterns**    | Several of them for one job: `AppShell`, `PlanCards` | Import it       |
| **Blocks**      | Whole pages and larger pieces with sample content    | Copy and change |

## Work on it

You need Node 22.18 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command            | Does                                                       |
| ------------------ | ---------------------------------------------------------- |
| `pnpm dev`         | Opens the docs site; a change to a component shows at once |
| `pnpm build`       | Builds the package and the docs site                       |
| `pnpm test`        | Component tests                                            |
| `pnpm test:visual` | Compares every example with its picture, pixel by pixel    |
| `pnpm generate`    | Updates the props and the component list after a change    |
| `pnpm ci:checks`   | Everything the pull request check runs                     |

It is a [Turborepo](https://turborepo.com):

| Folder              | Holds                                                |
| ------------------- | ---------------------------------------------------- |
| `packages/easyui`   | The package                                          |
| `apps/docs`         | The site: home page, docs and 168 examples with code |
| `packages/*-config` | Shared TypeScript, ESLint and Prettier settings      |
| `skills/easyui`     | A skill for coding agents that build with the kit    |
| `docs`              | How the project works                                |

## For coding agents

- **Building with the kit:** the skill in [`skills/easyui`](skills/easyui/SKILL.md). The docs site
  also serves `/llms.txt`, `/llms-full.txt` and every entry as Markdown, such as
  `/components/button.md` and `/blocks/sign-in-page.md`.
- **Working on the kit:** [`AGENTS.md`](AGENTS.md) and the skills in `.agents/skills`.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md). Report a security problem as [SECURITY.md](SECURITY.md)
says, not in an issue.

[MIT](LICENSE)
