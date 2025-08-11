import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

const baseURL = process.env.API_BASE || 'https://serverest.dev';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  retries: 1, // ajuda com rate limit de 100 req/min
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL
  }
});