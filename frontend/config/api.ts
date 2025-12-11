/**
 * Configuración de la API
 * La URL base se puede configurar mediante la variable de entorno NEXT_PUBLIC_API_URL
 * Si no está definida, usa localhost en desarrollo o la URL de producción en producción
 */
const isDevelopment =
  process.env.NODE_ENV === "development" ||
  (typeof window !== "undefined" && window.location.hostname === "localhost");

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (isDevelopment ? "http://localhost:4000" : "https://api.multiverse-creatures.com");

