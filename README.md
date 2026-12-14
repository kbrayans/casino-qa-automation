# Reto técnico QA Senior – Automatización del login (Casino Atlantic City)

Playwright + TypeScript con Page Object Model. Se ejecuta en Google Chrome con la ventana visible.

## Flujo automatizado (pregunta 10)
a. Abrir Google Chrome con la URL del casino
b. Clic en el botón de la cabecera (en el sitio se llama INGRESAR) y validar que aparece la ventana "Te damos la bienvenida"
c. Ingresar usuario y contraseña
d. Clic en INICIAR SESIÓN y validar que la sesión inició (desaparece INGRESAR y aparece DEPOSITAR)
e. Cerrar el navegador

## Ejecución (Windows)
```bash
cd reto-qa-casino
npm install
copy .env.example .env
npx playwright test --headed      # o: npm run test:login
npm run test:lento                # con pausa de 500 ms entre acciones
npm run test:debug                # paso a paso con el inspector
npm run report                    # reporte HTML con capturas por paso
```

## Estructura
```
fixtures/test.fixture.ts   inyecta los Page Objects en las pruebas
pages/BasePage.ts          clase base (Page + evidencia)
pages/HomePage.ts          cabecera: INGRESAR, DEPOSITAR
pages/LoginModal.ts        ventana de login
tests/login.spec.ts        flujo a–e con test.step
utils/env.ts               lectura y validación de credenciales
playwright.config.ts       Chrome visible y maximizado, evidencias en fallos
```
