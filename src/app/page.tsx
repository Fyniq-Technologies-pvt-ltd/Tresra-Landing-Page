"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { DialogVariant } from "@/components/landing/MotionPrimitives";
import { ActionDialog } from "@/components/landing/ActionDialog";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { EcosystemSection } from "@/components/landing/EcosystemSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { AppShowcaseSection } from "@/components/landing/AppShowcaseSection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  const [dialogVariant, setDialogVariant] = useState<DialogVariant | null>(null);

  return (
    <MotionConfig transition={{ type: "spring", damping: 20 }}>
      <div className="text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <ActionDialog variant={dialogVariant} onClose={() => setDialogVariant(null)} />

        <Navbar onOpenDialog={setDialogVariant} />

        <main className="overflow-x-hidden pt-[72.75px] bg-white">
          <HeroSection onOpenDialog={setDialogVariant} />
          <FeaturesSection />
          <HowItWorksSection />
          <EcosystemSection />
          <FaqSection />
          <FinalCtaSection onOpenDialog={setDialogVariant} />
          <AppShowcaseSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
