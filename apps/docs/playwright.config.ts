import { defineConfig, devices } from '@playwright/test';

const port = 4173;

export default defineConfig({
    testDir: 'tests',
    fullyParallel: true,
    workers: 4,
    forbidOnly: Boolean(process.env.CI),
    reporter: [['line'], ['html', { open: 'never' }]],
    snapshotPathTemplate: '{testDir}/baselines/{arg}{ext}',
    // The same browser on the same system draws the same pixels, so none may differ.
    expect: { toHaveScreenshot: { maxDiffPixels: 0, threshold: 0, scale: 'device' } },
    use: {
        ...devices['Desktop Chrome'],
        baseURL: `http://localhost:${port}`,
        // As on a Retina screen. At 1x the browser rounds letters and thin lines, not always the same way.
        deviceScaleFactor: 2,
        contextOptions: { reducedMotion: 'reduce' },
    },
    webServer: {
        command: `pnpm exec vite preview --port ${port} --strictPort`,
        port,
        reuseExistingServer: false,
    },
});
