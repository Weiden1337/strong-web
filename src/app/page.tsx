import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { WebsitePackages } from "@/components/sections/WebsitePackages";
import { WhyWebsite } from "@/components/sections/WhyWebsite";
import { Automation } from "@/components/sections/Automation";
import { ExtraServices } from "@/components/sections/ExtraServices";
import { SupportPlans } from "@/components/sections/SupportPlans";
import { Stats } from "@/components/sections/Stats";
import { Audience } from "@/components/sections/Audience";
import { TechStack } from "@/components/sections/TechStack";
import { Benefits } from "@/components/sections/Benefits";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Pricing />
        <WebsitePackages />
        <WhyWebsite />
        <Automation />
        <ExtraServices />
        <SupportPlans />
        <Stats />
        <Audience />
        <TechStack />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
