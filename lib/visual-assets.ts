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
  heroHome: { src: "/images/hero-home.webp", alt: "", position: "center 30%" },
  introFondo: { src: "/images/intro-fondo.webp", alt: "", position: "right center" },
  servicioSoftware: {
    src: "/images/servicio-software.webp",
    alt: "Persona revisando un tablero de control en un monitor de escritorio",
  },
  servicioWeb: {
    src: "/images/servicio-web.webp",
    alt: "Una página web vista en un celular y en un portátil sobre la mesa de un café",
  },
  servicioAutomatizacion: {
    src: "/images/servicio-automatizacion.webp",
    alt: "Dueña de un negocio respondiendo mensajes de clientes desde el celular",
  },
  servicioIntegracion: {
    src: "/images/servicio-integracion.webp",
    alt: "Escritorio con portátil, tablet y celular junto a un diagrama de flujo dibujado a mano",
  },
  calculadoraFondo: { src: "/images/calculadora-fondo.webp", alt: "" },
  planesFondo: { src: "/images/planes-fondo.webp", alt: "" },
  contactoFondo: { src: "/images/contacto-fondo.webp", alt: "", position: "right center" },
  footerFondo: { src: "/images/footer-fondo.webp", alt: "" },
} satisfies Record<string, VisualAsset>;

export type VisualAssetKey = keyof typeof visualAssets;

/** Imagen de cada solución en las tarjetas apiladas de la home. */
export const serviceImageKey: Record<string, VisualAssetKey> = {
  "software-a-medida": "servicioSoftware",
  "paginas-web-para-empresas": "servicioWeb",
  "automatizacion-e-ia": "servicioAutomatizacion",
  "integracion-de-herramientas": "servicioIntegracion",
};
