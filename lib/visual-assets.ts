/**
 * Imágenes del diseño "Estudio" (clon visual de OperatorX).
 *
 * Cada espacio tiene un `src` vacío mientras la imagen no exista: el componente `PhotoSlot`
 * muestra entonces un fondo neutro. Para activar una foto, guárdala en `public/images/estudio/`
 * con el nombre indicado y escribe su ruta en `src` (por ejemplo "/images/estudio/hero-home.webp").
 * La lista completa, con medidas y descripción, está en `docs/clones/operatorx/IMAGENES-PENDIENTES.md`.
 */
import type { ServiceSlug } from "@/lib/services";

export type VisualAsset = {
  /** Ruta pública de la imagen, o null mientras no exista. */
  src: string | null;
  mobileSrc?: string;
  mobileMedia?: string;
  /** Texto alternativo. Vacío si la imagen es decorativa (fondo). */
  alt: string;
  /** Posición del recorte (object-position). */
  position?: string;
};

export const visualAssets = {
  heroHome: {
    src: "/images/estudio/hero-home.webp",
    mobileSrc: "/images/estudio/hero-home-movil.webp",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
    position: "54% top",
  },
  introFondo: {
    src: "/images/estudio/intro-fondo.webp",
    mobileSrc: "/images/estudio/intro-fondo-movil.webp",
    alt: "",
    position: "right center",
  },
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
  calculadoraFondo: {
    src: "/images/estudio/calculadora-fondo.webp",
    mobileSrc: "/images/estudio/calculadora-fondo-movil.webp",
    alt: "",
  },
  planesFondo: {
    src: "/images/estudio/planes-fondo.webp",
    mobileSrc: "/images/estudio/planes-fondo-movil.webp",
    mobileMedia: "(width < 1024px)",
    alt: "",
  },
  contactoFondo: {
    src: "/images/estudio/contacto-fondo.webp",
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp",
    alt: "",
    position: "right center",
  },
  footerFondo: {
    src: "/images/estudio/footer-fondo.webp",
    mobileSrc: "/images/estudio/footer-fondo-movil.webp",
    alt: "",
  },
  // software: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  softwareHero: {
    src: "/images/estudio/servicio-software.webp", // temporal
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  softwareReto: { src: null, alt: "" },
  softwareCierre: {
    src: "/images/estudio/contacto-fondo.webp", // temporal
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp", // temporal
    alt: "",
  },
  // web: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  webHero: {
    src: "/images/estudio/servicio-web.webp", // temporal
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  webReto: { src: null, alt: "" },
  webCierre: {
    src: "/images/estudio/contacto-fondo.webp", // temporal
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp", // temporal
    alt: "",
  },
  // automatizacion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  automatizacionHero: {
    src: "/images/estudio/servicio-automatizacion.webp", // temporal
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  automatizacionReto: { src: null, alt: "" },
  automatizacionCierre: {
    src: "/images/estudio/contacto-fondo.webp", // temporal
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp", // temporal
    alt: "",
  },
  // integracion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  integracionHero: {
    src: "/images/estudio/servicio-integracion.webp", // temporal
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  integracionReto: { src: null, alt: "" },
  integracionCierre: {
    src: "/images/estudio/contacto-fondo.webp", // temporal
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp", // temporal
    alt: "",
  },
} satisfies Record<string, VisualAsset>;

export type VisualAssetKey = keyof typeof visualAssets;

/** Imagen de cada solución en las tarjetas apiladas de la home. */
export const serviceImageKey: Record<string, VisualAssetKey> = {
  "software-a-medida": "servicioSoftware",
  "paginas-web-para-empresas": "servicioWeb",
  "automatizacion-e-ia": "servicioAutomatizacion",
  "integracion-de-herramientas": "servicioIntegracion",
};

/** Fotos propias de cada página de solución: portada, "El reto" y cierre de contacto. */
export const serviceImages: Record<ServiceSlug, Record<"hero" | "reto" | "cierre", VisualAssetKey>> = {
  "software-a-medida": { hero: "softwareHero", reto: "softwareReto", cierre: "softwareCierre" },
  "paginas-web-para-empresas": { hero: "webHero", reto: "webReto", cierre: "webCierre" },
  "automatizacion-e-ia": { hero: "automatizacionHero", reto: "automatizacionReto", cierre: "automatizacionCierre" },
  "integracion-de-herramientas": { hero: "integracionHero", reto: "integracionReto", cierre: "integracionCierre" },
};
