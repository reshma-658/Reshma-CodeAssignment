import { defineConfig } from '@playwright/test';

const HOST = '127.0.0.1';
const PORT = 5173;
const baseURL = `http://${HOST}:${PORT}`;

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL,
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
   

  
});

