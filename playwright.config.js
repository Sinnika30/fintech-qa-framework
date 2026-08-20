'use strict';

const { defineConfig, devices } = require('@playwright/test');
const env = require('./config/environments');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: true,
  retries: 0,
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  reporter: [
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['list']
  ],
  webServer: env.usesMockServers ? [
    {
      command: 'node mock-server/server.js',
      port: 4000,
      reuseExistingServer: !process.env.CI,
    },
  ] : undefined,
  projects: [
    {
      name: 'UI Automation (Mocked)',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: env.uiBaseURL },
    },
    {
      name: 'API Automation',
      testDir: './tests/api',
      use: { baseURL: env.apiBaseURL },
    },
  ],
});