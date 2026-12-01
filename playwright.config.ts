import { defineConfig, devices } from '@playwright/test';

// ساعت ثابت فقط برای تست قطعی (تایمر تکنو تایم و انقضای تخفیف)؛ برنامه‌ی عادی از ساعت واقعی استفاده می‌کند.
const TEST_CLOCK = '2026-11-18T00:00:00.000Z';

export default defineConfig({
  testDir: './e2e',
  timeout: 40_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3000', trace: 'retain-on-failure' },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run build && npm run start',
        url: 'http://localhost:3000',
        env: { NEXT_PUBLIC_CLOCK_START: TEST_CLOCK },
        reuseExistingServer: !process.env.CI,
        timeout: 240_000,
      },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } } },
    { name: 'mobile', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } } },
  ],
});
