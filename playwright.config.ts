import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.casinoatlanticcity.com/',
    // a. "Abrir Google": se usa el Google Chrome instalado, con la ventana visible y maximizada
    channel: 'chrome',
    headless: process.env.HEADLESS === 'true',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
      slowMo: Number(process.env.SLOW_MO ?? 0),
    },
    locale: 'es-PE',
    timezoneId: 'America/Lima',
    // Concede la ubicación (Lima) para que Chrome no muestre el aviso "¿Usar tu ubicación?"
    permissions: ['geolocation'],
    geolocation: { latitude: -12.0464, longitude: -77.0428 },
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'google-chrome' }],
});
