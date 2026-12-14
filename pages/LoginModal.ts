import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Ventana (modal) de login "Te damos la bienvenida" que se abre al hacer clic en INGRESAR.
 */
export class LoginModal extends BasePage {
  private readonly lblTitulo: Locator;
  private readonly txtUsuario: Locator;
  private readonly txtContrasena: Locator;
  private readonly btnIniciarSesion: Locator;

  constructor(page: Page) {
    super(page);
    this.lblTitulo = page.getByText('Te damos la bienvenida');
    // Campos Material UI: se ubican por su etiqueta visible; name="user" / name="password" como respaldo
    this.txtUsuario = page
      .getByLabel('Usuario o correo electrónico')
      .or(page.locator('input[name="user"]'))
      .first();
    this.txtContrasena = page
      .getByLabel('Contraseña', { exact: true })
      .or(page.locator('input[name="password"]'))
      .first();
    this.btnIniciarSesion = page.getByRole('button', { name: /^iniciar sesi[oó]n$/i });
  }

  async validarVisible(): Promise<void> {
    await expect(this.lblTitulo).toBeVisible();
    await expect(this.txtUsuario).toBeVisible();
    await expect(this.txtContrasena).toBeVisible();
    await expect(this.btnIniciarSesion).toBeVisible();
  }

  async ingresarUsuario(usuario: string): Promise<void> {
    await this.txtUsuario.fill(usuario);
    await expect(this.txtUsuario).toHaveValue(usuario);
  }

  async ingresarContrasena(contrasena: string): Promise<void> {
    await this.txtContrasena.fill(contrasena);
    await expect(this.txtContrasena).toHaveValue(contrasena);
  }

  async clicIniciarSesion(): Promise<void> {
    await expect(this.btnIniciarSesion).toBeEnabled();
    await this.btnIniciarSesion.click();
  }

  async validarCerrado(): Promise<void> {
    await expect(this.lblTitulo).toBeHidden();
  }
}
