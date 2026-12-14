import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { cerrarPopupsAlAparecer } from '../utils/popups';

type Paginas = {
  homePage: HomePage;
};

/**
 * Fixture que registra el cierre automático de popups (promoción y cookies)
 * y entrega los Page Objects listos para usar.
 */
export const test = base.extend<Paginas>({
  homePage: async ({ page }, use) => {
    await cerrarPopupsAlAparecer(page);
    await use(new HomePage(page));
  },
});

export { expect } from '@playwright/test';