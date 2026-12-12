import { RevealTitle } from "@/features/landing/components/RevealTitle";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";
import { CertificateLookup } from "@/features/verification/CertificateLookup";
export const metadata = {
  title: "Certificate Verification | IT TechFusion Solutions",
};
export default function Verify() {
  return (
    <InteriorLayout>
      <section className="studio-surface">
        <div className="container studio-split">
          <div className="studio-copy">
            <p className="studio-kicker">Academy registry</p>
            <RevealTitle>{"Verify a certificate."}</RevealTitle>
            <p>
              Enter the code printed on an IT TechFusion certificate to check
              its recipient, program and issue date.
            </p>
          </div>
          <div className="studio-panel">
            <h2>Credential lookup</h2>
            <CertificateLookup />
          </div>
        </div>
      </section>
    </InteriorLayout>
  );
}
