/**
 * Personas reales del equipo (nombre, rol y foto en `public/equipo/`).
 * Mientras la lista esté vacía, la sección de equipo no se muestra.
 */
export interface TeamMember {
  name: string;
  role: string;
  /** Ruta de la foto en `public/`, por ejemplo "/equipo/nombre.jpg". */
  photo: string;
  bio?: string;
}

export const team: TeamMember[] = [];
