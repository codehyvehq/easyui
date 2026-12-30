import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ command }) => ({
    plugins: [react(), tailwindcss()],
    resolve: {
        // While you work, a change to the package shows at once. The build takes what the package
        // ships in `dist/`, so the finished site also tests the package.
        alias:
            command === 'serve'
                ? [
                      { find: /^easyuikit$/, replacement: file('../../packages/easyuikit/src/index.ts') },
                      {
                          find: /^easyuikit\/tailwind\.css$/,
                          replacement: file('../../packages/easyuikit/src/styles/tailwind.css'),
                      },
                  ]
                : [],
    },
    build: {
        rollupOptions: {
            // One page for the site, and one that draws a single example by itself.
            input: { site: file('index.html'), preview: file('preview.html') },
        },
    },
}));
