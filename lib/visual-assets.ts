/**
 * Imágenes del diseño "Estudio" (clon visual de OperatorX).
 *
 * Cada espacio tiene un `src` vacío mientras la imagen no exista: el componente `PhotoSlot`
 * muestra entonces un fondo neutro. Para activar una foto, guárdala en `public/images/estudio/`
 * con el nombre indicado y escribe su ruta en `src` (por ejemplo "/images/estudio/hero-home.webp").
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
  heroHome: { src: "/images/estudio/hero-home.webp", alt: "", position: "54% top" },
  introFondo: { src: "/images/estudio/intro-fondo.webp", alt: "", position: "right center" },
  servicioSoftware: {
    src: "/images/estudio/servicio-software.webp",
    alt: "Aplicación de inventario de muebles en un monitor de escritorio",
  },
  servicioWeb: {
    src: "/images/estudio/servicio-web.webp",
    alt: "Ficha de unos tenis en una tienda en línea vista desde un celular",
  },
  servicioAutomatizacion: {
    src: "/images/estudio/servicio-automatizacion.webp",
    alt: "Hombre consultando su celular mientras empaca pedidos de café",
  },
  servicioIntegracion: {
    src: "/images/estudio/servicio-integracion.webp",
    alt: "Agenda semanal en una tableta y notificación en un celular sobre el mismo escritorio",
  },
  calculadoraFondo: { src: "/images/estudio/calculadora-fondo.webp", alt: "" },
  planesFondo: { src: "/images/estudio/planes-fondo.webp", alt: "" },
  contactoFondo: { src: "/images/estudio/contacto-fondo.webp", alt: "", position: "right center" },
  footerFondo: { src: "/images/estudio/footer-fondo.webp", alt: "" },
} satisfies Record<string, VisualAsset>;

export type VisualAssetKey = keyof typeof visualAssets;

/** Imagen de cada solución en las tarjetas apiladas de la home. */
export const serviceImageKey: Record<string, VisualAssetKey> = {
  "software-a-medida": "servicioSoftware",
  "paginas-web-para-empresas": "servicioWeb",
  "automatizacion-e-ia": "servicioAutomatizacion",
  "integracion-de-herramientas": "servicioIntegracion",
};
