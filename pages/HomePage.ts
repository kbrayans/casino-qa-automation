import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LoginModal } from './LoginModal';

/**
 * Página principal del casino: cabecera con INGRESAR (sin sesión) o DEPOSITAR (con sesión).
 */
export class HomePage extends BasePage {
  private readonly btnIngresar: Locator;
  private readonly btnDepositar: Locator;

  constructor(page: Page) {
    super(page);
    // Botón de la cabecera: <button id="login"><span>INGRESAR</span></button>
    this.btnIngresar = page.getByRole('button', { name: /^ingresar$/i });
    this.btnDepositar = page
      .getByRole('button', { name: /depositar/i })
      .or(page.getByText(/^depositar$/i))
      .first();
  }

  async abrir(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page).toHaveURL(/casinoatlanticcity\.com/);
    await expect(this.btnIngresar).toBeVisible();
  }

  /** Hace clic en INGRESAR y devuelve la ventana de login ya visible. */
  async clicIngresar(): Promise<LoginModal> {
    await this.btnIngresar.click();
    const loginModal = new LoginModal(this.page);
    await loginModal.validarVisible();
    return loginModal;
  }

  async validarSesionIniciada(): Promise<void> {
    await expect(this.btnIngresar).toBeHidden();
    await expect(this.btnDepositar).toBeVisible();
  }
}
