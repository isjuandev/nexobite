"use client";

import { useId, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { PhotoSlot } from "@/components/photo-slot";
import { formatCOP } from "@/lib/plans";
import { siteConfig } from "@/lib/site-config";

/** Semanas laborales que se cuentan al año (descontando vacaciones y festivos). */
const WORK_WEEKS = 48;
const HOURS_PER_DAY = 8;

const examples = [
  "Copiar datos de una herramienta a otra",
  "Responder las mismas preguntas todo el día",
  "Armar a mano los mismos reportes cada semana",
];

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm text-ink-soft">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm text-ink tnum">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-signal w-full"
        style={{ ["--fill" as string]: `${percent}%` }}
      />
    </div>
  );
}

/**
 * Calculadora del costo del trabajo manual: el visitante pone sus propias cifras y ve cuántas horas
 * y cuánto dinero se van al año en tareas repetitivas. Es orientativa: no promete ahorros.
 */
export function ManualCostCalculator({ eyebrow }: { eyebrow: string }) {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(8);
  const [rate, setRate] = useState(15000);

  const hoursYear = people * hours * WORK_WEEKS;
  const costYear = hoursYear * rate;
  const workDays = Math.round(hoursYear / HOURS_PER_DAY);

  const message = `Hola NexoBite. Usé la calculadora de su página: en mi empresa ${people} ${
    people === 1 ? "persona dedica" : "personas dedican"
  } unas ${hours} horas a la semana a tareas repetitivas (${hoursYear.toLocaleString("es-CO")} horas al año). Quiero agendar un diagnóstico gratuito.`;
  const ctaUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <section id="costo" className="relative overflow-hidden bg-black py-24 sm:py-32">
      <PhotoSlot
        asset="calculadoraFondo"
        sizes="max(100vw, 1600px)"
        mobileSizes="(max-width: 639px) min(135vw, 600px), max(100vw, 880px)"
        className="max-sm:max-h-[min(240vw,1050px)] max-sm:mask-b-from-70%"
        fallbackClassName="bg-sheen"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <Container size="lg" className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <AnimatedSection className="lg:col-span-6">
            <div className="mb-6">
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <h2 className="display-2 mb-8 text-balance text-ink">
              ¿Cuánto le cuesta a tu empresa <span className="accent-dim">hacerlo a mano?</span>
            </h2>
            <p className="mb-10 max-w-lg text-pretty text-base text-ink-soft">
              Elige una tarea repetitiva e indica cuántas personas la hacen, cuántas horas le dedica cada una
              a la semana y cuánto cuesta una hora de trabajo. Verás el costo anual en pesos colombianos.
            </p>
            <ul className="divide-y divide-line border-y border-line">
              {examples.map((example) => (
                <li key={example} className="flex items-center gap-4 py-4 text-base text-ink">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {example}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={150} className="lg:col-span-6">
            <div className="glass p-6 sm:p-10">
              <div className="mb-8 flex items-center gap-2 font-mono text-label uppercase tracking-[0.05em] text-ink-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                Costo del trabajo manual
              </div>

              <div className="space-y-6">
                <Slider
                  label="Personas haciendo tareas repetitivas"
                  value={people}
                  min={1}
                  max={20}
                  step={1}
                  display={String(people)}
                  onChange={setPeople}
                />
                <Slider
                  label="Horas a la semana, por persona"
                  value={hours}
                  min={1}
                  max={30}
                  step={1}
                  display={`${hours} h`}
                  onChange={setHours}
                />
                <Slider
                  label="Costo por hora de cada persona"
                  value={rate}
                  min={8000}
                  max={60000}
                  step={1000}
                  display={formatCOP(rate)}
                  onChange={setRate}
                />
              </div>

              <dl className="mt-10 grid gap-3">
                <div className="@container min-w-0 rounded-md bg-black/50 p-5">
                  <dt className="font-mono text-micro uppercase tracking-[0.05em] text-ink-mute">Horas al año</dt>
                  <dd className="mt-2 font-display text-[min(10cqi,3rem)] font-semibold leading-tight tracking-[0.01em] text-ink tnum" aria-live="polite">
                    {hoursYear.toLocaleString("es-CO")}
                  </dd>
                  <dd className="mt-1 font-mono text-micro text-ink-mute tnum">
                    ≈ {workDays.toLocaleString("es-CO")} jornadas de 8 h
                  </dd>
                </div>
                <div className="@container min-w-0 rounded-md bg-black/50 p-5">
                  <dt className="font-mono text-micro uppercase tracking-[0.05em] text-ink-mute">Costo al año (COP)</dt>
                  <dd className="mt-2 font-display text-[min(10cqi,3rem)] font-semibold leading-tight tracking-[0.01em] text-signal tnum" aria-live="polite">
                    {formatCOP(costYear)}
                  </dd>
                  <dd className="mt-1 font-mono text-micro text-ink-mute">en tiempo de tu equipo</dd>
                </div>
              </dl>

              <Button variant="signal" size="lg" asChild className="group mt-6 w-full">
                <a href={ctaUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">
                  Quiero recuperar ese tiempo
                  <FaArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <p className="mt-3 text-center font-mono text-micro text-ink-mute">
                Cálculo orientativo con tus datos ({WORK_WEEKS} semanas laborales al año). No es una promesa de ahorro.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
