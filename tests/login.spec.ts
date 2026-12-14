import { test, expect } from '../fixtures/test.fixture';
import { type LoginModal } from '../pages/LoginModal';
import { obtenerCredenciales } from '../utils/env';

test.describe('Login - Casino Atlantic City', () => {
  test(
    'Iniciar sesión con credenciales válidas',
    { tag: ['@smoke', '@critical'] },
    async ({ page, homePage }, testInfo) => {
      const { usuario, contrasena } = obtenerCredenciales();
      let loginModal!: LoginModal;

      await test.step('a. Abrir Google Chrome con la URL del casino', async () => {
        await homePage.abrir();
        await homePage.adjuntarEvidencia(testInfo, '01-pagina-principal');
      });

      await test.step('b. Dar clic en "Iniciar sesión" de la cabecera (botón INGRESAR) y validar la ventana de login', async () => {
        loginModal = await homePage.clicIngresar();
        await loginModal.adjuntarEvidencia(testInfo, '02-ventana-login');
      });

      await test.step('c. Ingresar el nombre de usuario y la contraseña', async () => {
        await loginModal.ingresarUsuario(usuario);
        await loginModal.ingresarContrasena(contrasena);
        await loginModal.adjuntarEvidencia(testInfo, '03-credenciales-ingresadas');
      });

      await test.step('d. Dar clic en "INICIAR SESIÓN" y validar la sesión iniciada', async () => {
        await loginModal.clicIniciarSesion();
        await loginModal.validarCerrado();
        await homePage.validarSesionIniciada();
        await homePage.adjuntarEvidencia(testInfo, '04-sesion-iniciada');
      });

      await test.step('e. Cerrar el navegador', async () => {
        const navegador = page.context().browser();
        await page.context().close(); // cierra la ventana y guarda video/trace
        await navegador?.close(); // cierra Google Chrome por completo
        expect(navegador?.isConnected() ?? false).toBe(false);
      });
    },
  );
});