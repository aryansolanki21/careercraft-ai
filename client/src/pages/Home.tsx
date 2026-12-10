import { useAppData } from "../context/useAppData";

import Reveal from "../components/common/Reveal";

import HeroSection from "../components/home/HeroSection";
import ToolsSection from "../components/home/ToolsSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import FAQSection from "../components/home/FAQSection";
import CTASection from "../components/home/CTASection";
import FooterSection from "../components/home/FooterSection";
import PricingSection from "../components/home/PricingSection";

const Home = () => {
  const { isAuth } = useAppData();

  const primaryTo = isAuth ? "/analyse" : "/register";
  const primaryLabel = isAuth ? "Analyse a resume" : "Upload your resume";

  return (
    <>
      <main>
        {/* Hero */}
        <Reveal>
          <HeroSection
            primaryTo={primaryTo}
            primaryLabel={primaryLabel}
            isAuth={isAuth}
          />
        </Reveal>

        {/* Features / Tools */}
        <Reveal delay={120}>
          <ToolsSection />
        </Reveal>

        {/* How it works */}
        <Reveal delay={140}>
          <HowItWorksSection />
        </Reveal>

        {/* Pricing */}
        <Reveal delay={140}>
          <PricingSection />
        </Reveal>

        {/* FAQ */}
        <Reveal delay={120}>
          <FAQSection />
        </Reveal>

        {/* Final CTA */}
        <Reveal delay={140}>
          <CTASection
            primaryTo={primaryTo}
            primaryLabel={primaryLabel}
          />
        </Reveal>
      </main>

      <FooterSection />
    </>
  );
};

export default Home;