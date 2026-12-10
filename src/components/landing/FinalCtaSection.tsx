"use client";

import type { DialogVariant } from "./MotionPrimitives";

export function FinalCtaSection({
  onOpenDialog,
}: {
  onOpenDialog: (variant: DialogVariant) => void;
}) {
  return (
    <section id="get-started" className="features-section bg-white">
      <div className="max-w-[1352px] mx-auto text-center py-4 md:py-12">
        <h2 className="font-[family-name:var(--font-heading)] font-medium text-[clamp(1.45rem,5.8vw,2.25rem)] leading-[1.22] md:text-[48px] md:leading-[60px] tracking-[-0.02em] text-[#201e1e] max-w-3xl mx-auto">
          Your salon deserves a better <br />
          way to run
        </h2>

        <p className="feature-card-description max-w-[330px] sm:max-w-[560px] mx-auto mt-3.5 sm:mt-4">
          From managing appointments to keeping your team organised, bring your salon operations together with Tresra.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7 sm:mt-8 w-full max-w-[280px] sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={() => onOpenDialog("early-bird")}
            className="btn-hero-primary w-full sm:w-auto"
          >
            Get started for free
          </button>

          <button
            type="button"
            onClick={() => onOpenDialog("customer-app")}
            className="btn-hero-secondary w-full sm:w-auto"
          >
            <svg viewBox="0 0 512 512" className="w-4 h-4 text-[#201e1e] shrink-0" fill="currentColor" aria-hidden="true">
              <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
            </svg>
            <span>Download the Android app</span>
          </button>
        </div>
      </div>
    </section>
  );
}
