import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
}

export function BrandLogo({
  className,
  markClassName,
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className={cn("relative block shrink-0", markClassName)}>
        <Image
          src="/logo-mark-dark.svg"
          width={34}
          height={30}
          alt="NexoBite Logo"
          priority
          className="object-contain"
        />
      </span>
      {showWordmark && (
        <span className="font-display text-xl font-bold uppercase leading-none tracking-[0.02em] text-ink">
          Nexobite
        </span>
      )}
    </span>
  );
}
