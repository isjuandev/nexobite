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
  /** Exportación directa para fondos anchos y pantallas de alta densidad. */
  wideSrc?: string;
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
    wideSrc: "/images/estudio/hd/hero-home.webp",
    mobileSrc: "/images/estudio/hero-home-movil.webp",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
    position: "54% top",
  },
  introFondo: {
    src: "/images/estudio/intro-fondo.webp",
    wideSrc: "/images/estudio/hd/intro-fondo.webp",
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
    wideSrc: "/images/estudio/hd/calculadora-fondo.webp",
    mobileSrc: "/images/estudio/calculadora-fondo-movil.webp",
    alt: "",
  },
  plataformaHero: {
    src: "/images/estudio/plataforma/hero.webp",
    wideSrc: "/images/estudio/hd/plataforma/hero.webp",
    mobileSrc: "/images/estudio/plataforma/hero-movil.webp",
    alt: "",
    position: "60% top",
  },
  plataformaDiagnostico: {
    src: "/images/estudio/plataforma/diagnostico.webp",
    alt: "Dos personas conversan y toman notas en un taller de cerámica",
  },
  plataformaPruebas: {
    src: "/images/estudio/plataforma/pruebas.webp",
    alt: "Una persona revisa una conversación en el celular junto al computador",
  },
  plataformaActivacion: {
    src: "/images/estudio/plataforma/activacion.webp",
    alt: "Dos personas del taller revisan juntas el portátil",
  },
  plataformaCierre: {
    src: "/images/estudio/plataforma/cierre.webp",
    wideSrc: "/images/estudio/hd/plataforma/cierre.webp",
    mobileSrc: "/images/estudio/plataforma/cierre-movil.webp",
    alt: "",
  },
  planesFondo: {
    src: "/images/estudio/planes-fondo.webp",
    wideSrc: "/images/estudio/hd/planes-fondo.webp",
    mobileSrc: "/images/estudio/planes-fondo-movil.webp",
    mobileMedia: "(width < 1024px)",
    alt: "",
  },
  contactoFondo: {
    src: "/images/estudio/contacto-fondo.webp",
    wideSrc: "/images/estudio/hd/contacto-fondo.webp",
    mobileSrc: "/images/estudio/contacto-fondo-movil.webp",
    alt: "",
    position: "right center",
  },
  footerFondo: {
    src: "/images/estudio/footer-fondo.webp",
    wideSrc: "/images/estudio/hd/footer-fondo.webp",
    mobileSrc: "/images/estudio/footer-fondo-movil.webp",
    alt: "",
  },
  // software: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  softwareHero: {
    src: "/images/estudio/soluciones/software-hero.webp",
    wideSrc: "/images/estudio/hd/soluciones/software-hero.webp",
    mobileSrc: "/images/estudio/soluciones/software-hero-movil.webp",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
    position: "60% top",
  },
  softwareReto: {
    src: "/images/estudio/soluciones/software-reto.webp",
    mobileSrc: "/images/estudio/soluciones/software-reto-movil.webp",
    alt: "Manos revisando hojas impresas en un escritorio con cuaderno, calculadora y notas",
  },
  softwareCierre: {
    src: "/images/estudio/soluciones/software-cierre.webp",
    wideSrc: "/images/estudio/hd/soluciones/software-cierre.webp",
    mobileSrc: "/images/estudio/soluciones/software-cierre-movil.webp",
    alt: "",
  },
  // web: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  webHero: {
    src: "/images/estudio/soluciones/web-hero.webp",
    wideSrc: "/images/estudio/hd/soluciones/web-hero.webp",
    mobileSrc: "/images/estudio/soluciones/web-hero-movil.webp",
    position: "right top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  webReto: {
    src: "/images/estudio/soluciones/web-reto.webp",
    mobileSrc: "/images/estudio/soluciones/web-reto-movil.webp",
    alt: "Persona mirando la pantalla en blanco de su celular en un paradero",
  },
  webCierre: {
    src: "/images/estudio/soluciones/web-cierre.webp",
    wideSrc: "/images/estudio/hd/soluciones/web-cierre.webp",
    mobileSrc: "/images/estudio/soluciones/web-cierre-movil.webp",
    alt: "",
  },
  // automatizacion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  automatizacionHero: {
    src: "/images/estudio/soluciones/automatizacion-hero.webp",
    wideSrc: "/images/estudio/hd/soluciones/automatizacion-hero.webp",
    mobileSrc: "/images/estudio/soluciones/automatizacion-hero-movil.webp",
    position: "70% top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  automatizacionReto: {
    src: "/images/estudio/soluciones/automatizacion-reto.webp",
    mobileSrc: "/images/estudio/soluciones/automatizacion-reto-movil.webp",
    alt: "Persona revisando el celular en el mostrador después de cerrar el negocio",
  },
  automatizacionCierre: {
    src: "/images/estudio/soluciones/automatizacion-cierre.webp",
    wideSrc: "/images/estudio/hd/soluciones/automatizacion-cierre.webp",
    mobileSrc: "/images/estudio/soluciones/automatizacion-cierre-movil.webp",
    alt: "",
  },
  // integracion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  integracionHero: {
    src: "/images/estudio/soluciones/integracion-hero.webp",
    wideSrc: "/images/estudio/hd/soluciones/integracion-hero.webp",
    mobileSrc: "/images/estudio/soluciones/integracion-hero-movil.webp",
    position: "70% top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  integracionReto: {
    src: "/images/estudio/soluciones/integracion-reto.webp",
    mobileSrc: "/images/estudio/soluciones/integracion-reto-movil.webp",
    alt: "Persona copiando datos del celular al computador junto a varias hojas impresas",
  },
  integracionCierre: {
    src: "/images/estudio/soluciones/integracion-cierre.webp",
    wideSrc: "/images/estudio/hd/soluciones/integracion-cierre.webp",
    mobileSrc: "/images/estudio/soluciones/integracion-cierre-movil.webp",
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
