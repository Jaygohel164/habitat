import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

import { playwright } from '@vitest/browser-playwright';

const dirname =
  typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// Use a pre-installed Chromium when present (cloud dev containers), else Playwright's own.
// Override with CHROMIUM_PATH=/path/to/chrome.
const chromiumPath =
  process.env.CHROMIUM_PATH ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(dirname, '.storybook') }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            // Reduced motion: stories render their final state, so a11y checks (contrast,
            // visibility) see what users see at rest, not a frame mid-animation.
            provider: playwright({
              contextOptions: { reducedMotion: 'reduce' },
              ...(chromiumPath ? { launchOptions: { executablePath: chromiumPath } } : {}),
            }),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
