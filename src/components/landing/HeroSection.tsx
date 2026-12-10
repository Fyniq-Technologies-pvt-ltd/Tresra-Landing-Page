"use client";

import { motion } from "framer-motion";
import type { DialogVariant } from "./MotionPrimitives";

const heroLines = [
  ["One", "platform", "for", "your"],
  ["business,", "your", "team", "and", "your"],
  ["customers"],
];

export function HeroSection({
  onOpenDialog,
}: {
  onOpenDialog: (variant: DialogVariant) => void;
}) {
  return (
    <section id="hero" className="hero-section">
      <div className="max-w-[1512px] mx-auto relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <motion.h1
            className="hero-heading"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.09, delayChildren: 0.15 },
              },
            }}
          >
            {heroLines.map((line, lineIndex) => (
              <span key={lineIndex} className="block whitespace-nowrap sm:whitespace-normal">
                {line.map((word, wordIndex) => (
                  <span key={`${lineIndex}-${wordIndex}`}>
                    <motion.span
                      className="inline-block will-change-transform"
                      variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                    {wordIndex < line.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full max-w-[280px] sm:max-w-none mx-auto will-change-transform"
          >
            <button
              onClick={() => onOpenDialog("early-bird")}
              className="btn-hero-primary w-full sm:w-auto"
            >
              Get started for free
            </button>
            <a
              href="#features"
              className="btn-hero-secondary w-full sm:w-auto"
            >
              Explore features
            </a>
          </motion.div>
        </div>

        {/* Product Showcase Mockup with Purple Glow */}
        <div className="hero-image-wrapper">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.78, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.35, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
            className="hero-glow will-change-transform"
          />
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.15, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 will-change-transform"
          >
            <img
              src="/assets/product-img.png"
              alt="Tresra web dashboard and mobile app calendar mockup"
              className="hero-product-image select-none drop-shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
