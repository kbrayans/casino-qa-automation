/**
 * Lee una variable de entorno obligatoria.
 * Falla con un mensaje claro si no existe, en lugar de enviar un valor vacío al formulario.
 */
function obtenerVariable(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) {
    throw new Error(`Falta la variable de entorno "${nombre}". Copia .env.example a .env y complétala.`);
  }
  return valor;
}

export interface Credenciales {
  usuario: string;
  contrasena: string;
}

export function obtenerCredenciales(): Credenciales {
  return {
    usuario: obtenerVariable('CASINO_USER'),
    contrasena: obtenerVariable('CASINO_PASSWORD'),
  };
}
