import { type Page, type TestInfo } from '@playwright/test';

/**
 * Clase base de todas las páginas: comparte la instancia de Page y utilidades comunes.
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Adjunta una captura al reporte HTML como evidencia del paso. */
  async adjuntarEvidencia(testInfo: TestInfo, nombre: string): Promise<void> {
    await testInfo.attach(nombre, {
      body: await this.page.screenshot(),
      contentType: 'image/png',
    });
  }
}
