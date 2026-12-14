import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Botones píldora (identidad "Estudio", clon visual de OperatorX).
 * `default`/`primary` invierten con el tono de la sección: blanco sobre negro, negro sobre blanco.
 * `signal` (naranja de marca) es el CTA comercial.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-normal transition-[color,background-color,border-color,box-shadow,scale] duration-200 ease-out motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-signal/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-ink text-paper hover:bg-ink/85",
        primary: "bg-ink text-paper hover:bg-ink/85",
        signal: "bg-signal text-on-signal hover:bg-signal-deep",
        destructive: "bg-alert/80 text-white hover:bg-alert focus-visible:ring-alert/40",
        outline: "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
        secondary: "bg-card text-ink hover:bg-line",
        ghost: "bg-transparent text-ink-soft hover:bg-card hover:text-ink",
        link: "rounded-none text-ink underline decoration-signal decoration-1 underline-offset-4 hover:text-signal",
      },
      size: {
        default: "h-10 px-5 has-[>svg]:px-4",
        sm: "h-9 gap-1.5 px-4 text-[13px] has-[>svg]:px-3.5",
        lg: "h-12 px-7 text-[15px] has-[>svg]:px-6",
        icon: "size-10",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
