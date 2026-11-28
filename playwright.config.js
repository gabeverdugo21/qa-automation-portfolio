// @ts-check
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

/**
 * Un solo config para todo el portafolio.
 * Cada dominio (banca, ecommerce, viajes) es un "project" de Playwright
 * con su propia carpeta de tests y su propia baseURL.
 */
module.exports = defineConfig({
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,          // en CI falla si alguien dejó un test.only
  retries: process.env.CI ? 2 : 0,        // los sitios de práctica a veces fallan: reintentos solo en CI
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    ...devices['Desktop Chrome'],
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'banca',
      testDir: './projects/banca/tests',
      use: { baseURL: process.env.BANCA_URL || 'https://parabank.parasoft.com/parabank/' },
    },
    {
      name: 'ecommerce',
      testDir: './projects/ecommerce/tests',
      use: { baseURL: process.env.ECOMMERCE_URL || 'https://automationexercise.com' },
    },
    {
      name: 'viajes',
      testDir: './projects/viajes/tests',
      use: { baseURL: process.env.VIAJES_URL || 'https://blazedemo.com' },
    },
  ],
});
