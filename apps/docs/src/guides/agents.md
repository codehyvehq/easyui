The kit is written to be read by coding agents as well as by people.

## Add the skill

`skills/easyui` in the repository teaches an agent how to build with the kit: the setup, the rules,
and what each component is for. Copy the folder to where your agent looks for skills, such as
`.claude/skills/easyui`.

## Read the docs as text

| Address                   | Holds                                     |
| ------------------------- | ----------------------------------------- |
| `/llms.txt`               | A list of everything, one line each       |
| `/llms-full.txt`          | All the docs in one file                  |
| `/components/button.md`   | One entry, with its example and its props |
| `/blocks/sign-in-page.md` | One block, with its code                  |

"Copy page" at the top of an entry gives you the same text to paste.

## Types are the reference

Each prop has a comment that says what it does. An agent finds them in
`node_modules/@codehyve/easyui/dist`, for the version you have installed.
