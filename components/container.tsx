import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeVariants = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  // OperatorX: contenido a lo ancho con márgenes laterales de 60px en escritorio
  lg: "max-w-[1440px]",
  xl: "max-w-[1600px]",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  size = "lg",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-[60px]",
        sizeVariants[size],
        className
      )}
    >
      {children}
    </div>
  );
}
