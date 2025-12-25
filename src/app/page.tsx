import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CTA } from "@/components/sections/CTA";
import { DemoModalProvider } from "@/context/DemoModalContext";

export default function Home() {
  return (
    <DemoModalProvider>
      <main className="min-h-screen bg-white dark:bg-black selection:bg-blue-100 dark:selection:bg-blue-900">
        <Navbar />
        <Hero />
        <Services />
        <WhyUs />
        <HowItWorks />
        <CTA />
        <Footer />
      </main>
    </DemoModalProvider>
  );
}