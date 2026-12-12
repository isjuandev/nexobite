import Image from "next/image";
import { cn } from "@/lib/utils";
import { visualAssets, type VisualAsset, type VisualAssetKey } from "@/lib/visual-assets";

interface PhotoSlotProps {
  asset: VisualAssetKey;
  className?: string;
  /** Clases del fondo que se ve mientras la imagen no exista (por defecto, brillo oscuro). */
  fallbackClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Las fotos reutilizadas dentro de una tarjeta conservan el tamaño de la tarjeta. */
  useAlternateSources?: boolean;
  /** Contenido opcional que se pinta encima del fondo neutro (p. ej. un icono grande). */
  children?: React.ReactNode;
}

/**
 * Espacio de foto del diseño "Estudio". Si la imagen está definida en `lib/visual-assets.ts`
 * la muestra a sangre (object-cover); si no, pinta un fondo neutro con el mismo tamaño.
 * Debe ir dentro de un contenedor con `position: relative` y tamaño definido.
 */
export function PhotoSlot({
  asset,
  className,
  fallbackClassName = "bg-sheen",
  sizes = "100vw",
  priority = false,
  useAlternateSources = true,
  children,
}: PhotoSlotProps) {
  const { src, alt, position, wideSrc, mobileSrc, mobileMedia = "(width < 768px)" }: VisualAsset =
    visualAssets[asset];

  if (!src) {
    return (
      <div className={cn("absolute inset-0", fallbackClassName, className)} aria-hidden="true">
        {children}
      </div>
    );
  }

  return (
    <picture className={cn("absolute inset-0", className)}>
      {useAlternateSources && mobileSrc && <source media={mobileMedia} srcSet={mobileSrc} />}
      {useAlternateSources && wideSrc && (
        <source
          media="(min-width: 1536px), (min-width: 1024px) and (min-resolution: 1.5dppx)"
          srcSet={wideSrc}
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </picture>
  );
}
