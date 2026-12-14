import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-svh bg-paper text-ink">
      <Container>
        <div className="flex min-h-svh flex-col items-start py-6">
          <Link href="/" aria-label="NexoBite · Inicio">
            <BrandLogo markClassName="h-7 w-7" />
          </Link>
          <div className="my-auto w-full py-20">
            <p className="eyebrow mb-6">[404] Página no encontrada</p>
            <h1 className="display-2 max-w-3xl text-balance">
              No encontramos <span className="accent-dim">esta página</span>
            </h1>
            <p className="mt-6 text-ink-soft">
              Revisa el enlace o explora nuestras soluciones para tu empresa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg"><Link href="/">Volver al inicio</Link></Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#soluciones">Ver soluciones</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
