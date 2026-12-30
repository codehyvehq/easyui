import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['tests/package/*.test.ts'], hookTimeout: 60_000 } });
