// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  
  reporter: 'html',

  timeout: 30 *1000,  //Test Timeout
  expect:{            //Assertion Timeout
    timeout: 30 *1000,
  },
 
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://eventhub.rahulshettyacademy.com',

    headless : false,
    trace : 'retain-on-failure',
    screenshot: 'only-on-failure',
    retries: 2,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },

    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    
  ],
 
});

module.exports = config;


