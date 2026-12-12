/**
 * Imágenes del diseño "Estudio" (clon visual de OperatorX).
 *
 * Cada espacio tiene un `src` vacío mientras la imagen no exista: el componente `PhotoSlot`
 * muestra entonces un fondo neutro. Para activar una foto, guárdala en `public/images/`
 * con el nombre indicado y escribe su ruta en `src` (por ejemplo "/images/hero-home.webp").
 * La lista completa, con medidas y descripción, está en `docs/clones/operatorx/IMAGENES-PENDIENTES.md`.
 */
export type VisualAsset = {
  /** Ruta pública de la imagen, o null mientras no exista. */
  src: string | null;
  /** Texto alternativo. Vacío si la imagen es decorativa (fondo). */
  alt: string;
  /** Posición del recorte (object-position). */
  position?: string;
};

export const visualAssets = {
  heroHome: { src: null, alt: "", position: "center 30%" },
  introFondo: { src: null, alt: "" },
  servicioSoftware: { src: null, alt: "" },
  servicioWeb: { src: null, alt: "" },
  servicioAutomatizacion: { src: null, alt: "" },
  servicioIntegracion: { src: null, alt: "" },
  calculadoraFondo: { src: null, alt: "" },
  planesFondo: { src: null, alt: "" },
  contactoFondo: { src: null, alt: "" },
  footerFondo: { src: null, alt: "" },
} satisfies Record<string, VisualAsset>;

export type VisualAssetKey = keyof typeof visualAssets;

/** Imagen de cada solución en las tarjetas apiladas de la home. */
export const serviceImageKey: Record<string, VisualAssetKey> = {
  "software-a-medida": "servicioSoftware",
  "paginas-web-para-empresas": "servicioWeb",
  "automatizacion-e-ia": "servicioAutomatizacion",
  "integracion-de-herramientas": "servicioIntegracion",
};
