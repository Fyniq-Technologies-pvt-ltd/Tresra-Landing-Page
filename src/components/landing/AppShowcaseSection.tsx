"use client";

import { motion } from "framer-motion";

export function AppShowcaseSection() {
  return (
    <section className="bg-white px-0 lg:px-[40px] min-[1200px]:px-[80px] pb-12 md:pb-20">
      <div className="app-showcase-box">
        <div aria-hidden="true" className="app-showcase-glow" />

        <motion.img
          initial={{ y: 28 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          src="/assets/footer%20visual.png"
          alt="Tresra mobile app showcase"
          className="app-showcase-image select-none will-change-transform"
        />
      </div>
    </section>
  );
}
