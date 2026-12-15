import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { env } from './src/config/env';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: ['src/steps/**/*.ts', 'src/fixtures/index.ts'],
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  snapshotPathTemplate: 'snapshots/{platform}/{projectName}/{arg}{ext}',
  expect: {
    toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0.01 },
  },
  use: {
    baseURL: env.baseUrl,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, grepInvert: /@mobile/ },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grepInvert: /@mobile|@a11y|@responsive/ },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, grepInvert: /@mobile|@a11y|@responsive/ },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] }, grepInvert: /@keyboard|@reflow|@resize/ },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] }, grepInvert: /@a11y|@reflow|@resize/ },
  ],
});
