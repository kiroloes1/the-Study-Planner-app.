import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  outputDir: '.expo/test-results',
  use: {
    baseURL: 'http://localhost:8291',
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chromium',
    viewport: { width: 390, height: 844 },
    timezoneId: 'Africa/Cairo',
    actionTimeout: 4500,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npx expo serve .expo/test-web --port 8291',
    url: 'http://localhost:8291',
    timeout: 30000,
  },
});
