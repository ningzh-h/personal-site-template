import { defineConfig, devices } from '@playwright/test';

/**
 * 本地冒烟测试。默认使用 Playwright 自带的 Chromium，首次运行先执行：
 *   npx playwright install chromium
 * 想改用系统浏览器时，通过 PLAYWRIGHT_CHANNEL 指定，例如：
 *   PLAYWRIGHT_CHANNEL=chrome npm run test:e2e
 */
const channel = process.env.PLAYWRIGHT_CHANNEL;
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  timeout: 30_000,
  expect: { timeout: 6_000 },
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4321',
    ...(channel ? { channel } : {}),
    locale: 'zh-CN',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
