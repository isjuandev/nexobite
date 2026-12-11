/**
 * Casos de éxito reales, publicados solo con permiso por escrito del cliente.
 * Mientras la lista esté vacía, la sección de casos no se muestra.
 * Las cifras de `result` deben estar medidas y aprobadas por el cliente.
 */
export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  /** Línea de solución principal (slug de `lib/services.ts`) o "plataforma". */
  solution: string;
  challenge: string;
  solutionSummary: string;
  result: string;
}

export const cases: CaseStudy[] = [];
