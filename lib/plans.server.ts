import { siteConfig } from "@/lib/site-config";
import {
  capabilityKeys,
  fallbackPlans,
  formatCOP,
  planWhatsappMessages,
  type CapabilityKey,
  type Plan,
  type PlanId,
} from "@/lib/plans";

/** Tier interno del SaaS → plan de la landing. */
const TIER_TO_PLAN: Record<string, PlanId> = { esencial: "start", avanzado: "sales", premium: "scale" };
const PLAN_NUMBER: Record<PlanId, string> = { start: "01", sales: "02", scale: "03" };

interface PublicPlan {
  plan: string;
  label?: string;
  tagline?: string | null;
  audience?: string | null;
  description?: string;
  timeframe?: string | null;
  badge?: string | null;
  highlighted?: boolean;
  valueProps?: string[];
  supportLevel?: string | null;
  implementation?: string | null;
  ctaLabel?: string | null;
  setupPriceCop?: number;
  monthlyPriceCop?: number;
  limits?: {
    maxTeamMembers?: number;
    maxConversationsPerMonth?: number;
    maxCustomers?: number;
    maxAppointmentsPerMonth?: number;
    maxWhatsappLines?: number;
  };
  capabilities?: Partial<Record<CapabilityKey, boolean>>;
}

const isPositive = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value > 0;

/** Convierte un plan de la API; si le falta algo esencial devuelve `null` y se usa el respaldo. */
function toPlan(item: PublicPlan): Plan | null {
  const id = TIER_TO_PLAN[item.plan];
  if (!id || !isPositive(item.setupPriceCop) || !isPositive(item.monthlyPriceCop)) {
    return null;
  }
  const fallback = fallbackPlans.find((plan) => plan.id === id)!;
  const limits = item.limits ?? {};
  const label = (item.label ?? id).trim();

  return {
    id,
    name: `[${PLAN_NUMBER[id]}] ${label.toUpperCase()}`,
    subtitle: item.tagline || fallback.subtitle,
    target: item.audience || fallback.target,
    setup: item.setupPriceCop,
    monthly: item.monthlyPriceCop,
    setupPrice: formatCOP(item.setupPriceCop),
    monthlyPrice: formatCOP(item.monthlyPriceCop),
    timeframe: item.timeframe || fallback.timeframe,
    highlighted: item.highlighted === true,
    badge: item.badge ?? null,
    features: item.valueProps?.length ? item.valueProps : fallback.features,
    support: item.supportLevel || fallback.support,
    implementation: item.implementation || fallback.implementation,
    ctaText: item.ctaLabel || fallback.ctaText,
    whatsappMessage: planWhatsappMessages[id],
    limits: {
      conversations: limits.maxConversationsPerMonth ?? fallback.limits.conversations,
      customers: limits.maxCustomers ?? fallback.limits.customers,
      appointments: limits.maxAppointmentsPerMonth ?? fallback.limits.appointments,
      team: limits.maxTeamMembers ?? fallback.limits.team,
      lines: limits.maxWhatsappLines ?? fallback.limits.lines,
    },
    capabilities: Object.fromEntries(
      capabilityKeys.map((key) => [key, item.capabilities?.[key] ?? fallback.capabilities[key]]),
    ) as Plan["capabilities"],
  };
}

/**
 * Planes publicados en el SaaS (`GET /public/plans`), revalidados cada hora.
 * Si la API falla o responde algo incompleto, devuelve `fallbackPlans` para que la página
 * (y el build) nunca se rompan.
 */
export async function getPlans(): Promise<Plan[]> {
  try {
    const response = await fetch(`${siteConfig.saasApiUrl}/public/plans`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const body = (await response.json()) as { data?: { plans?: PublicPlan[] } };
    const plans = (body.data?.plans ?? []).map(toPlan).filter((plan): plan is Plan => plan !== null);
    // Se usan los del SaaS solo si llegan los tres: una tabla a medias confunde más que una desactualizada.
    if (new Set(plans.map((plan) => plan.id)).size !== 3) {
      throw new Error("La API no devolvió Start, Sales y Scale");
    }
    return plans;
  } catch (error) {
    console.warn(`[planes] Uso el respaldo local: ${error instanceof Error ? error.message : String(error)}`);
    return fallbackPlans;
  }
}
