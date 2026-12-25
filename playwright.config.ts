import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:8098', trace: 'retain-on-failure', ...devices['Desktop Chrome'] },
  webServer: { command: 'npm run preview', url: 'http://localhost:8098', reuseExistingServer: true },
});
