/**
 * Extrae un mensaje de error de diferentes tipos de datos
 * @param error - El error que puede ser de cualquier tipo
 * @returns Una cadena con el mensaje del error
 */
export function getErrorMessage(error: unknown): string {
  // Verifica si el error es una instancia de la clase Error
  // En este caso, accede directamente a la propiedad 'message'
  if (error instanceof Error) {
    return error.message;
  }

  // Si no es un Error, pero es un objeto y tiene la propiedad 'message'
  // Convierte el mensaje a string para asegurar que devuelve una cadena
  if (error && typeof error === "object" && "message" in error) {
    return String(error.message);
  }

  // Si el error ya es una cadena de texto, devuélvelo directamente
  if (typeof error === "string") {
    return error;
  }

  // Si ninguna de las condiciones anteriores se cumple, devuelve un mensaje por defecto
  return "An error ocurrend";
}
