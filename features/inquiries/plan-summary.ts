import type { PackagePlan } from "@/features/landing/data/catalog";

export type QuotePlan = Pick<
  PackagePlan,
  | "slug"
  | "name"
  | "price_pkr"
  | "billing_period"
  | "features"
  | "is_starting_from"
>;

export function formatPlanPrice(plan: QuotePlan) {
  return `${plan.is_starting_from ? "From " : ""}PKR ${plan.price_pkr.toLocaleString("en-PK")} / ${plan.billing_period}`;
}
