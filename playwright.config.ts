import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 90000,
  fullyParallel: false,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: 'https://www.lambdatest.com/selenium-playground/',
    trace: 'on',
    screenshot: 'on',
  },
  projects: [
    {
      name: 'local-chromium',
      use: {
        browserName: 'chromium',
        video: 'on',
      },
    },
    {
      name: 'lambdatest-win-chrome',
      use: {
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
            JSON.stringify({
              browserName: 'Chrome',
              browserVersion: 'latest',
              'LT:Options': {
                platform: 'Windows 10',
                build: 'Playwright 101 Final Run',
                name: 'Test Scenario - Windows 10 Chrome',
                user: process.env.LT_USERNAME,
                accessKey: process.env.LT_ACCESS_KEY,
                network: true,
                video: true,
                console: true,
                visual: true,
              },
            })
          )}`,
        },
      },
    },
    {
      name: 'lambdatest-mac-firefox',
      use: {
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
            JSON.stringify({
              browserName: 'pw-firefox',
              browserVersion: 'latest',
              'LT:Options': {
                platform: 'macOS Sonoma',
                build: 'Playwright 101 Final Run', 
                name: 'Test Scenario - macOS Firefox',
                user: process.env.LT_USERNAME,
                accessKey: process.env.LT_ACCESS_KEY,
                network: true,
                video: true,
                console: true,
                visual: true,
              },
            })
          )}`,
        },
      },
    },
  ],
});