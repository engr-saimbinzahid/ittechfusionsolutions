import { DiplomaJourney } from "@/features/diplomas/DiplomaJourney";
import { Collaborations } from "@/features/collaborations/Collaborations";
import { LandingMotion } from "@/features/landing/components/LandingMotion";
import { Offerings } from "@/features/landing/components/Offerings";
import { Approach } from "@/features/landing/components/Approach";
import { About } from "@/features/landing/components/About";
import { Header } from "@/features/landing/components/Header";
import { Hero } from "@/features/landing/components/Hero";
import { Services } from "@/features/landing/components/Services";
import { Academy } from "@/features/landing/components/Academy";
import { Contact } from "@/features/landing/components/Contact";

export default function Home() {
  return (
    <LandingMotion containerId="home">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Academy />
        <Approach />
        <DiplomaJourney showLink />
        <Offerings />
        <About />
        <Collaborations />
      </main>
      <Contact />
    </LandingMotion>
  );
}
