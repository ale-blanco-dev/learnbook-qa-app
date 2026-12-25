import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: { trace: 'retain-on-failure', ...devices['Desktop Chrome'] },
  projects: [
    { name: 'sitio', testDir: './tests', use: { baseURL: 'http://localhost:8098' } },
    { name: 'ejemplos', testDir: './src/ejemplos', use: { baseURL: 'http://localhost:8097' } },
  ],
  webServer: [
    { command: 'npm run preview', url: 'http://localhost:8098', reuseExistingServer: true },
    { command: 'node tests/servidor-pagos.mjs', url: 'http://localhost:8097/salud', reuseExistingServer: true },
  ],
});
