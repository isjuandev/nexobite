import { firstYearCost, formatCOP, plans } from "@/lib/plans";

/** Nombre corto del plan ("[01] START" → "Start"). */
const shortName = (name: string) => {
  const raw = name.split("·").pop()?.trim() ?? name;
  return raw.charAt(0) + raw.slice(1).toLowerCase();
};

const maxCost = Math.max(...plans.map(firstYearCost));
const maxDays = 25;
const dayTicks = [0, 5, 10, 15, 20, 25];

/** Segmento de barra con su valor en un tooltip al pasar el puntero (los valores también están en la tabla accesible). */
function Segment({
  value,
  total,
  label,
  className,
}: {
  value: number;
  total: number;
  label: string;
  className: string;
}) {
  return (
    <span
      className={`group relative h-full first:rounded-l-sm last:rounded-r-sm ${className}`}
      style={{ width: `${(value / total) * 100}%` }}
    >
      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-sm border border-line bg-paper px-2 py-1 font-mono text-label text-ink group-hover:block">
        {label}: <span className="tnum">{formatCOP(value)}</span>
      </span>
    </span>
  );
}

/** Dos gráficos con los datos de `lib/plans.ts`: costo del primer año y tiempo de entrega. */
export function PlanCharts() {
  return (
    <div className="grid gap-6 rounded-md border border-line bg-card p-5 sm:p-6 md:grid-cols-2 md:gap-10">
      {/* Costo del primer año */}
      <figure>
        <figcaption className="mb-1 text-sm font-semibold text-ink">Costo del primer año por plan</figcaption>
        <p className="mb-4 text-xs text-ink-mute">
          Pago único + 12 mensualidades, en COP. No incluye lo que WhatsApp cobra por conversación en la conexión oficial.
        </p>
        <div className="mb-4 flex flex-wrap gap-4 text-xs text-ink-soft" aria-hidden="true">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-signal" />
            Pago único
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-copper" />
            12 mensualidades
          </span>
        </div>
        <ul className="space-y-4" aria-hidden="true">
          {plans.map((p) => {
            const total = firstYearCost(p);
            return (
              <li key={p.id}>
                <div className="mb-1.5 flex items-baseline justify-between text-xs">
                  <span className="font-medium text-ink">{shortName(p.name)}</span>
                  <span className="font-mono text-ink tnum">{formatCOP(total)}</span>
                </div>
                <div className="h-3" style={{ width: `${(total / maxCost) * 100}%` }}>
                  <div className="draw-x flex h-full gap-0.5">
                    <Segment value={p.setup} total={total} label="Pago único" className="bg-signal" />
                    <Segment value={p.monthly * 12} total={total} label="12 mensualidades" className="bg-copper" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="sr-only">
          <table>
            <caption>Costo del primer año por plan, en COP</caption>
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Pago único</th>
                <th scope="col">12 mensualidades</th>
                <th scope="col">Total primer año</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id}>
                  <th scope="row">{shortName(p.name)}</th>
                  <td>{formatCOP(p.setup)}</td>
                  <td>{formatCOP(p.monthly * 12)}</td>
                  <td>{formatCOP(firstYearCost(p))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>

      {/* Tiempo de entrega */}
      <figure>
        <figcaption className="mb-1 text-sm font-semibold text-ink">Tiempo para dejarlo listo</figcaption>
        <p className="mb-4 text-xs text-ink-mute">Días hábiles desde que empezamos.</p>
        <ul className="space-y-4">
          {plans.map((p) => (
            <li key={p.id}>
              <div className="mb-1.5 flex items-baseline justify-between text-xs">
                <span className="font-medium text-ink">{shortName(p.name)}</span>
                <span className="font-mono text-ink tnum">
                  {p.days[0]}–{p.days[1]} días
                </span>
              </div>
              <div className="relative h-3 rounded-sm bg-line/60" aria-hidden="true">
                <div
                  className="draw-x absolute inset-y-0 rounded-sm bg-signal"
                  style={{
                    left: `${(p.days[0] / maxDays) * 100}%`,
                    width: `${((p.days[1] - p.days[0]) / maxDays) * 100}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="relative mt-3 h-4 font-mono text-micro text-ink-mute" aria-hidden="true">
          {dayTicks.map((t, i) => (
            <span
              key={t}
              className={`absolute tnum ${i === 0 ? "" : i === dayTicks.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: `${(t / maxDays) * 100}%` }}
            >
              {t}
            </span>
          ))}
        </div>
      </figure>
    </div>
  );
}
