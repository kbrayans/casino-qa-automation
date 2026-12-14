import { test, type Locator, type Page } from '@playwright/test';

/** Imagen del popup de promoción (Optimove / BEE Popup). */
const SELECTOR_IMAGEN_PROMO = 'img.bee-popup-center, img[src*="optimove"]';

/** Posibles botones X del popup, identificados por su clase o atributos. */
const SELECTOR_BOTON_CERRAR = [
  '[class*="bee-popup"] [class*="close" i]',
  '[class*="bee-popup"] [id*="close" i]',
  '[class*="bee-popup"] [aria-label*="close" i]',
  '[class*="bee-popup"] [aria-label*="cerrar" i]',
  '[class*="bee-popup"] [title*="close" i]',
  '[class*="bee-popup"] [title*="cerrar" i]',
].join(', ');

/**
 * Registra "vigilantes" que actúan como un usuario real cuando aparece algo encima de la página:
 *   1. Popup de promoción: se deja aparecer y se cierra con su botón X.
 *   2. Banner de cookies: se acepta.
 * Playwright revisa antes de cada acción si están visibles; si no aparecen, no hacen nada.
 * Cada cierre queda registrado como un paso en el reporte.
 */
export async function cerrarPopupsAlAparecer(page: Page): Promise<void> {
  const imagenPromo = page.locator(SELECTOR_IMAGEN_PROMO).first();
  await page.addLocatorHandler(imagenPromo, async () => {
    await test.step('Cerrar popup de promoción con el botón X', async () => {
      await cerrarPopupPromo(page, imagenPromo);
    });
  });

  const btnAceptarCookies = page.getByText(/^aceptar cookies$/i).first();
  await page.addLocatorHandler(btnAceptarCookies, async () => {
    await test.step('Aceptar el banner de cookies', async () => {
      await btnAceptarCookies.click();
    });
  });
}

async function cerrarPopupPromo(page: Page, imagenPromo: Locator): Promise<void> {
  // 1. Botón X identificado por su clase o atributos
  const btnCerrar = page.locator(SELECTOR_BOTON_CERRAR).first();
  if (await btnCerrar.isVisible().catch(() => false)) {
    await btnCerrar.click();
    if (await seOculto(imagenPromo)) return;
  }

  // 2. La X está en la esquina superior derecha de la imagen: clic real del mouse en esa posición,
  //    solo si en ese punto hay un elemento distinto a la imagen (para no abrir la promoción por error)
  const caja = await imagenPromo.boundingBox();
  if (caja) {
    const x = caja.x + caja.width - 4;
    const y = caja.y + 4;
    const hayBotonEncima = await page.evaluate(
      ({ px, py, selector }) => {
        const elemento = document.elementFromPoint(px, py);
        return !!elemento && !elemento.matches(selector);
      },
      { px: x, py: y, selector: SELECTOR_IMAGEN_PROMO },
    );
    if (hayBotonEncima) {
      await page.mouse.click(x, y);
      if (await seOculto(imagenPromo)) return;
    }
  }

  // 3. Respaldo: tecla Escape
  await page.keyboard.press('Escape');
  if (await seOculto(imagenPromo)) return;

  throw new Error(
    'No se pudo cerrar el popup de promoción. Inspeccionar su botón X y actualizar SELECTOR_BOTON_CERRAR en utils/popups.ts',
  );
}

async function seOculto(elemento: Locator): Promise<boolean> {
  return elemento
    .waitFor({ state: 'hidden', timeout: 3_000 })
    .then(() => true)
    .catch(() => false);
}