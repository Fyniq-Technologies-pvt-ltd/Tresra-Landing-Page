"use client";

import { motion } from "framer-motion";

const imageVariants = {
  hidden: { y: 24 },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 0.75,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const featureCards = [
  {
    gridClass: "features-card-1",
    image: "/assets/insights%20customer.png",
    imageAlt: "Customer insights preview",
    objectPosition: "object-top",
    pill: "Customer",
    title: "Every customer, in one place",
    description:
      "Keep customer details organised and easily accessible whenever you need them.",
  },
  {
    gridClass: "features-card-2",
    image: "/assets/employees.png",
    imageAlt: "Employees schedule and revenue preview",
    objectPosition: "object-top",
    pill: "Staff",
    title: "Your team, in sync",
    description:
      "Manage your staff, organise schedules, and keep everyone on the same page.",
  },
  {
    gridClass: "features-card-3",
    image: "/assets/visual.png",
    imageAlt: "Online visibility mobile app preview",
    objectPosition: "object-top",
    pill: "Online visibility",
    title: "Get discovered. Get booked.",
    description:
      "Let customers discover your shop and book appointments online.",
  },
  {
    gridClass: "features-card-4",
    image: "/assets/calader.png",
    imageAlt: "Bookings calendar preview",
    objectPosition: "object-left-top",
    pill: "Bookings",
    title: "Every appointment, organized",
    description:
      "Manage bookings and schedules with a clear calendar. Keep your day running smoothly.",
  },
  {
    gridClass: "features-card-5",
    image: "/assets/dashboard.png",
    imageAlt: "Business insights dashboard preview",
    objectPosition: "object-left-top",
    pill: "Business insights",
    title: "Know how your business is doing.",
    description:
      "Track business and staff performance with insights and automated reports.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="max-w-[1352px] mx-auto">
        {/* Section Header */}
        <div
          className="mb-10 md:mb-12"
        >
          <span className="inline-flex items-center px-3 py-2 rounded-full border border-[#DCDADA] bg-[#FDFDFD] text-[#652eeb] text-body500-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)]">
            Features
          </span>
          <h2 className="features-heading mt-4 max-w-xl">
            Everything you need to keep your salon running smoothly, in one place.
          </h2>
        </div>

        <div className="features-bento-grid">
          {featureCards.map((card, index) => (
            <div key={card.pill} className={`features-card ${card.gridClass}`}>
              <div className="features-card-visual">
                <motion.img
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={imageVariants}
                  src={card.image}
                  alt={card.imageAlt}
                  className={`w-full h-full ${index >= 3 ? "rounded-tl-[12px]" : "rounded-t-[12px]"
                    } object-cover ${card.objectPosition} select-none will-change-transform`}
                />
                <div className="features-card-fade" />
              </div>

              <div className="feature-card-content">
                <span className="feature-chip">
                  {card.pill}
                </span>
                <div className="space-y-1.5">
                  <h3 className="feature-card-heading">
                    {card.title}
                  </h3>
                  <p className="feature-card-description">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
