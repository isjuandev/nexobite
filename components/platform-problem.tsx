import { Container } from "@/components/container";
import { AnimatedSection } from "@/components/animated-section";
import { FaTimes, FaCheck } from "react-icons/fa";

/** Ejemplo ilustrativo: el mismo mensaje de las 10:42 PM, atendido a mano y con el asistente. */
const lanes = [
  {
    id: "mano",
    label: "Atendiendo a mano",
    tone: "alert" as const,
    gap: "10 h 33 min sin respuesta",
    events: [
      { time: "10:42 PM", text: "Pregunta el precio" },
      { time: "9:15 AM", text: "Tu equipo responde" },
    ],
    result: "Ya le escribió a otro negocio",
  },
  {
    id: "nexobite",
    label: "Con NexoBite",
    tone: "signal" as const,
    gap: "Resuelto en 2 minutos",
    events: [
      { time: "10:42 PM", text: "Pregunta el precio" },
      { time: "10:42 PM", text: "El asistente responde" },
      { time: "10:44 PM", text: "Agenda cita para mañana" },
    ],
    result: "Cliente en tu agenda",
  },
];

/** Marcas del eje, en proporción a los 633 minutos entre 10:42 PM y 9:15 AM. */
const axis = [
  { label: "10:42 PM", at: 0 },
  { label: "12 AM", at: 12.3 },
  { label: "3 AM", at: 40.8 },
  { label: "6 AM", at: 69.2 },
  { label: "9:15 AM", at: 100 },
];

const alsoChanges = [
  {
    criterion: "Preguntas de siempre",
    before: "Tu equipo copia y pega precios, ubicaciones y catálogos todo el día.",
    after: "Se resuelven solas con menús y respuestas listas.",
  },
  {
    criterion: "Seguimiento",
    before: "Los interesados quedan en el celular de cada asesor y se olvidan.",
    after: "Todos en un solo lugar, con mensajes que retoman a los pendientes.",
  },
];

export function PlatformProblem() {
  return (
    <section id="problemas" className="border-b border-line bg-card/30 py-20 sm:py-28">
      <Container size="lg">
        <AnimatedSection>
          <div className="mb-3">
            <span className="eyebrow">01 · EL PROBLEMA</span>
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-3xl font-semibold text-ink sm:text-4xl">
            Dónde se pierden las ventas cuando{" "}
            <span className="text-copper">atiendes a mano</span>
          </h2>
          <p className="mb-12 max-w-2xl text-pretty text-base text-ink-soft">
            Quien responde primero suele quedarse con la venta. Mira el mismo mensaje atendido de dos formas.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <figure className="rounded-md border border-line bg-card p-5 sm:p-8">
            <figcaption className="mb-6 font-mono text-xs uppercase text-ink-mute">
              Ejemplo · Un cliente escribe un martes a las{" "}
              <span className="text-ink tnum">10:42 PM</span>
            </figcaption>

            <div className="space-y-8">
              {lanes.map((lane) => {
                const isSignal = lane.tone === "signal";
                return (
                  <div key={lane.id}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-semibold uppercase ${
                          isSignal ? "text-signal" : "text-alert"
                        }`}
                      >
                        {lane.label}
                      </span>
                      <span className="font-mono text-label text-ink-mute tnum">{lane.gap}</span>
                    </div>

                    {/* Pista proporcional al tiempo: de 10:42 PM a 9:15 AM */}
                    <div className="relative h-2 rounded-sm bg-line" aria-hidden="true">
                      {isSignal ? (
                        <div className="draw-x absolute inset-y-0 left-0 w-[3%] min-w-3 rounded-sm bg-signal" />
                      ) : (
                        <div className="draw-x absolute inset-0 rounded-sm bg-[repeating-linear-gradient(90deg,var(--alert)_0_6px,transparent_6px_12px)] opacity-70" />
                      )}
                      <span
                        className={`absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-card ${
                          isSignal ? "bg-signal" : "bg-alert"
                        }`}
                      />
                      <span
                        className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-card ${
                          isSignal ? "left-[3%] bg-signal" : "right-0 bg-alert"
                        }`}
                      />
                    </div>

                    {!isSignal && (
                      <div
                        className="relative mt-2 hidden h-4 font-mono text-micro text-ink-mute sm:block"
                        aria-hidden="true"
                      >
                        {axis.map((t, i) => (
                          <span
                            key={t.label}
                            className={`absolute whitespace-nowrap tnum ${
                              i === 0 ? "" : i === axis.length - 1 ? "-translate-x-full" : "-translate-x-1/2"
                            }`}
                            style={{ left: `${t.at}%` }}
                          >
                            {t.label}
                          </span>
                        ))}
                      </div>
                    )}

                    <ol className="stagger mt-4 grid gap-2 sm:grid-cols-4">
                      {lane.events.map((e) => (
                        <li key={e.text} className="rounded-sm border border-line bg-paper px-3 py-2">
                          <span className="block font-mono text-label text-ink-mute tnum">{e.time}</span>
                          <span className="text-sm text-ink">{e.text}</span>
                        </li>
                      ))}
                      <li
                        className={`flex items-center gap-2 rounded-sm border px-3 py-2 text-sm font-medium sm:col-start-4 ${
                          isSignal
                            ? "border-signal/40 bg-signal-soft text-ink"
                            : "border-alert/40 bg-paper text-ink"
                        }`}
                      >
                        {isSignal ? (
                          <FaCheck className="h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
                        ) : (
                          <FaTimes className="h-3.5 w-3.5 shrink-0 text-alert" aria-hidden="true" />
                        )}
                        {lane.result}
                      </li>
                    </ol>
                  </div>
                );
              })}
            </div>

          </figure>
        </AnimatedSection>

        <AnimatedSection delay={250}>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {alsoChanges.map((c) => (
              <li key={c.criterion} className="rounded-md border border-line bg-card p-5 text-sm">
                <p className="mb-3 font-medium text-ink">{c.criterion}</p>
                <p className="mb-2 flex items-start gap-2.5 text-ink-soft">
                  <FaTimes className="mt-0.5 h-3.5 w-3.5 shrink-0 text-alert" aria-hidden="true" />
                  <span><span className="sr-only">Atendiendo a mano: </span>{c.before}</span>
                </p>
                <p className="flex items-start gap-2.5 text-ink">
                  <FaCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-signal" aria-hidden="true" />
                  <span><span className="sr-only">Con NexoBite: </span>{c.after}</span>
                </p>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </Container>
    </section>
  );
}
