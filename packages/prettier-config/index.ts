import type { Config } from 'prettier';

/** The code style of the whole repository. */
const config: Config = {
    printWidth: 120,
    tabWidth: 4,
    semi: true,
    singleQuote: true,
    trailingComma: 'all',
    endOfLine: 'lf',
    overrides: [
        { files: ['*.md'], options: { printWidth: 100, proseWrap: 'always', tabWidth: 2 } },
        { files: ['*.json', '*.yaml', '*.yml'], options: { tabWidth: 2 } },
    ],
};

export default config;
