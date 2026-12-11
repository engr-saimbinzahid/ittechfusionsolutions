import { Policy } from "@/features/policies/Policy";
import document from "@/features/policies/refund-policy.json";
export const metadata = {
  title: document.title + " | IT TechFusion Solutions",
};
export default function PolicyPage() {
  return <Policy document={document} />;
}
