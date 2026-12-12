import { InquiryForm } from "./InquiryForm";
import { getPublishedPlans } from "./plans";

export async function QuoteFormContent({
  searchParams,
}: {
  searchParams: Promise<{ package?: string | string[] }>;
}) {
  const [{ package: requested }, plans] = await Promise.all([
    searchParams,
    getPublishedPlans(),
  ]);
  const selected =
    typeof requested === "string"
      ? plans.find((plan) => plan.slug === requested)
      : undefined;
  return (
    <>
      {requested && !selected && (
        <p className="quote-plan-note" role="status">
          That plan is unavailable. Choose a current plan or request a one-time
          quote.
        </p>
      )}
      <InquiryForm
        key={selected?.slug ?? "project"}
        mode="quote"
        initialPlan={selected?.slug}
        plans={plans.map(
          ({
            slug,
            name,
            price_pkr,
            billing_period,
            is_starting_from,
            features,
          }) => ({
            slug,
            name,
            price_pkr,
            billing_period,
            is_starting_from,
            features,
          }),
        )}
      />
    </>
  );
}
