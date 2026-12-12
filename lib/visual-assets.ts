import type { ServiceSlug } from "@/lib/services";

/** Los fondos de 2880 px también tienen una versión de 3840 px. */
function photo(file: string, width: number, hdWidth: 1800 | 2160 | 2880) {
  const root = "/images/estudio";
  const src = `${root}/${file}`;
  const candidates = [`${src} ${width}w`, `${root}/hd/${file} ${hdWidth}w`];
  if (hdWidth === 2880) candidates.push(`${root}/uhd/${file} 3840w`);
  return { src, srcSet: candidates.join(", ") };
}

export type VisualAsset = {
  src: string | null;
  srcSet?: string;
  mobile?: ReturnType<typeof photo>;
  mobileMedia?: string;
  /** Texto alternativo. Vacío si la imagen es decorativa (fondo). */
  alt: string;
  /** Posición del recorte (object-position). */
  position?: string;
};

export const visualAssets = {
  heroHome: {
    ...photo("hero-home.webp", 1536, 2880),
    mobile: photo("hero-home-movil.webp", 941, 1800),
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
    position: "54% top",
  },
  introFondo: {
    ...photo("intro-fondo.webp", 1672, 2880),
    mobile: photo("intro-fondo-movil.webp", 941, 1800),
    alt: "",
    position: "right center",
  },
  servicioSoftware: {
    ...photo("servicio-software.webp", 1448, 2160),
    alt: "Aplicación de inventario de muebles en un monitor de escritorio",
  },
  servicioWeb: {
    ...photo("servicio-web.webp", 1448, 2160),
    alt: "Ficha de unos tenis en una tienda en línea vista desde un celular",
  },
  servicioAutomatizacion: {
    ...photo("servicio-automatizacion.webp", 1448, 2160),
    alt: "Hombre consultando su celular mientras empaca pedidos de café",
  },
  servicioIntegracion: {
    ...photo("servicio-integracion.webp", 1448, 2160),
    alt: "Agenda semanal en una tableta y notificación en un celular sobre el mismo escritorio",
  },
  calculadoraFondo: {
    ...photo("calculadora-fondo.webp", 1536, 2880),
    mobile: photo("calculadora-fondo-movil.webp", 941, 1800),
    mobileMedia: "(width < 1024px)",
    alt: "",
  },
  plataformaHero: {
    ...photo("plataforma/hero.webp", 2160, 2880),
    mobile: photo("plataforma/hero-movil.webp", 1008, 1800),
    alt: "",
    position: "60% top",
  },
  plataformaDiagnostico: {
    ...photo("plataforma/diagnostico.webp", 1080, 1800),
    alt: "Dos personas conversan y toman notas en un taller de cerámica",
  },
  plataformaPruebas: {
    ...photo("plataforma/pruebas.webp", 1080, 1800),
    alt: "Una persona revisa una conversación en el celular junto al computador",
  },
  plataformaActivacion: {
    ...photo("plataforma/activacion.webp", 1080, 1800),
    alt: "Dos personas del taller revisan juntas el portátil",
  },
  plataformaCierre: {
    ...photo("plataforma/cierre.webp", 2160, 2880),
    mobile: photo("plataforma/cierre-movil.webp", 1008, 1800),
    alt: "",
  },
  planesFondo: {
    ...photo("planes-fondo.webp", 1536, 2880),
    mobile: photo("planes-fondo-movil.webp", 941, 1800),
    mobileMedia: "(width < 1024px)",
    alt: "",
  },
  contactoFondo: {
    ...photo("contacto-fondo.webp", 1536, 2880),
    mobile: photo("contacto-fondo-movil.webp", 941, 1800),
    alt: "",
    position: "right center",
  },
  footerFondo: {
    ...photo("footer-fondo.webp", 1774, 2880),
    mobile: photo("footer-fondo-movil.webp", 941, 1800),
    mobileMedia: "(width < 1024px)",
    alt: "",
  },
  // software: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  softwareHero: {
    ...photo("soluciones/software-hero.webp", 1536, 2880),
    mobile: photo("soluciones/software-hero-movil.webp", 948, 1800),
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
    position: "60% top",
  },
  softwareReto: {
    ...photo("soluciones/software-reto.webp", 1448, 2160),
    mobile: photo("soluciones/software-reto-movil.webp", 1122, 2160),
    alt: "Manos revisando hojas impresas en un escritorio con cuaderno, calculadora y notas",
  },
  softwareCierre: {
    ...photo("soluciones/software-cierre.webp", 1536, 2880),
    mobile: photo("soluciones/software-cierre-movil.webp", 948, 1800),
    alt: "",
  },
  // web: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  webHero: {
    ...photo("soluciones/web-hero.webp", 2160, 2880),
    mobile: photo("soluciones/web-hero-movil.webp", 1008, 1800),
    position: "right top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  webReto: {
    ...photo("soluciones/web-reto.webp", 1536, 2160),
    mobile: photo("soluciones/web-reto-movil.webp", 1024, 2160),
    alt: "Persona mirando la pantalla en blanco de su celular en un paradero",
  },
  webCierre: {
    ...photo("soluciones/web-cierre.webp", 2160, 2880),
    mobile: photo("soluciones/web-cierre-movil.webp", 1008, 1800),
    alt: "",
  },
  // automatizacion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  automatizacionHero: {
    ...photo("soluciones/automatizacion-hero.webp", 2160, 2880),
    mobile: photo("soluciones/automatizacion-hero-movil.webp", 1008, 1800),
    position: "70% top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  automatizacionReto: {
    ...photo("soluciones/automatizacion-reto.webp", 1536, 2160),
    mobile: photo("soluciones/automatizacion-reto-movil.webp", 1024, 2160),
    alt: "Persona revisando el celular en el mostrador después de cerrar el negocio",
  },
  automatizacionCierre: {
    ...photo("soluciones/automatizacion-cierre.webp", 2160, 2880),
    mobile: photo("soluciones/automatizacion-cierre-movil.webp", 1008, 1800),
    alt: "",
  },
  // integracion: ver docs/clones/operatorx/PROMPTS-SOLUCIONES.md
  integracionHero: {
    ...photo("soluciones/integracion-hero.webp", 2160, 2880),
    mobile: photo("soluciones/integracion-hero-movil.webp", 1008, 1800),
    position: "70% top",
    mobileMedia: "(max-aspect-ratio: 4/5)",
    alt: "",
  },
  integracionReto: {
    ...photo("soluciones/integracion-reto.webp", 1536, 2160),
    mobile: photo("soluciones/integracion-reto-movil.webp", 1024, 2160),
    alt: "Persona copiando datos del celular al computador junto a varias hojas impresas",
  },
  integracionCierre: {
    ...photo("soluciones/integracion-cierre.webp", 2160, 2880),
    mobile: photo("soluciones/integracion-cierre-movil.webp", 1008, 1800),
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
