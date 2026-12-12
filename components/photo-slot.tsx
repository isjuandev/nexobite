import Image from "next/image";
import { cn } from "@/lib/utils";
import { visualAssets, type VisualAssetKey } from "@/lib/visual-assets";

interface PhotoSlotProps {
  asset: VisualAssetKey;
  className?: string;
  /** Clases del fondo que se ve mientras la imagen no exista (por defecto, brillo oscuro). */
  fallbackClassName?: string;
  sizes?: string;
  priority?: boolean;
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
  children,
}: PhotoSlotProps) {
  const { src, alt, position } = visualAssets[asset] as { src: string | null; alt: string; position?: string };

  if (!src) {
    return (
      <div className={cn("absolute inset-0", fallbackClassName, className)} aria-hidden="true">
        {children}
      </div>
    );
  }

  return (
    <div className={cn("absolute inset-0", className)} aria-hidden={alt ? undefined : true}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
