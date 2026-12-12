import { getCatalog, type PackagePlan } from "@/features/landing/data/catalog";

export async function getPublishedPlans() {
  const records = await getCatalog<PackagePlan>("packages");
  return records
    .filter((plan) => plan.is_published === 1)
    .sort((a, b) => a.price_pkr - b.price_pkr);
}
