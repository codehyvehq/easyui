/** The pages of text, in the order to read them. The text is in `guides/<slug>.md`. */
export const guides = [
    {
        slug: 'getting-started',
        href: '/docs',
        name: 'Getting started',
        about: 'Install the package, load the fonts and make the first page.',
    },
    {
        slug: 'frameworks',
        href: '/docs/frameworks',
        name: 'Frameworks',
        about: 'Links, the current page and server rendering in the framework you use.',
    },
    {
        slug: 'theming',
        href: '/docs/theming',
        name: 'Theming',
        about: 'Light and dark, accents, and values of your own.',
    },
    {
        slug: 'agents',
        href: '/docs/agents',
        name: 'Coding agents',
        about: 'A skill and plain text, for agents that build with the kit.',
    },
    {
        slug: 'foundations',
        href: '/foundations',
        name: 'Foundations',
        about: 'How to write, color, space and arrange a screen.',
    },
] as const;
