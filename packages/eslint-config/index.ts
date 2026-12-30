import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** The lint rules of every package and app here. */
export default tseslint.config(
    { ignores: ['**/dist', '**/coverage', '**/.consumer', '**/generated', '**/test-results', '**/playwright-report'] },
    js.configs.recommended,
    tseslint.configs.strict,
    tseslint.configs.stylistic,
    {
        plugins: { 'react-hooks': reactHooks },
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
        rules: {
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'error',
            '@typescript-eslint/array-type': ['error', { default: 'generic' }],
            '@typescript-eslint/consistent-type-definitions': 'off',
            '@typescript-eslint/consistent-type-imports': 'error',
            // A handler that does nothing is a real value in an example and in a default context.
            '@typescript-eslint/no-empty-function': 'off',
            // `noUncheckedIndexedAccess` makes these needed after a length check.
            '@typescript-eslint/no-non-null-assertion': 'off',
        },
    },
);
