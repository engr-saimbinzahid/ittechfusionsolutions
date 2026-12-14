import { Policy } from "@/features/policies/Policy";
import document from "@/features/policies/terms.json";
import { ServiceDelivery } from "@/features/services/ServiceDelivery";

export const metadata = {
  title: document.title + " | IT TechFusion Solutions",
};
export default function PolicyPage() {
  return (
    <Policy document={document}>
      <ServiceDelivery />
    </Policy>
  );
}
