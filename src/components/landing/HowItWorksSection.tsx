"use client";

import { motion } from "framer-motion";

const visualVariants = {
  hidden: { y: 24 },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 0.75,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const steps = [
  {
    number: "01",
    visualClass: "how-card-visual-1",
    image: "/assets/signup.png",
    imageAlt: "Sign up with Google or Phone number",
    title: "Create your account",
    description: "Sign up with Tresra and get started with setting up your business.",
  },
  {
    number: "02",
    visualClass: "how-card-visual-2",
    image: "/assets/setup.png",
    imageAlt: "Set up shop photos, details, and business hours",
    title: "Set up your shop",
    description: "Add your business details, services, and staff to get everything organised.",
  },
  {
    number: "03",
    visualClass: "how-card-visual-3",
    image: "/assets/your_shop.png",
    imageAlt: "Manage appointments, customers, and insights",
    title: "Run your business",
    description: "Manage appointments, keep track of your team, and organise daily operations.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="features-section">
      <div className="max-w-[1352px] mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-12">
          <span className="inline-flex items-center px-3 py-2 rounded-full border border-[#DCDADA] bg-[#FDFDFD] text-[#652eeb] text-body500-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)]">
            How it works
          </span>
          <h2 className="features-heading mt-4 max-w-xl">
            Get your shop up and running in three simple steps.
          </h2>
        </div>

        {/* 3-Step Cards Grid */}
        <div className="how-grid">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`how-card ${
                index === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className={`how-card-visual ${step.visualClass}`}>
                <motion.img
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={visualVariants}
                  src={step.image}
                  alt={step.imageAlt}
                  className="how-card-image select-none will-change-transform"
                />
              </div>

              <div className="feature-card-content">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#DCDADA] bg-[#FDFDFD] shadow-[0px_4px_16px_0px_#0000001A] text-xs font-medium text-[#201e1e]">
                  {step.number}
                </span>
                <div className="space-y-1.5">
                  <h3 className="feature-card-heading">{step.title}</h3>
                  <p className="feature-card-description">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
