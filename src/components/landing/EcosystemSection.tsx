"use client";

import { motion } from "framer-motion";

const liftVariants = {
  initial: { y: 24 },
  visible: {
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const ecosystemRows = [
  {
    badge: "Owner",
    title: "Stay in control of your business",
    description:
      "Manage bookings, review completed appointments and payments, and track your business performance, all from the owner app.",
    bgClass: "ecosystem-card-1",
    image: "/assets/card1.png",
    imageAlt: "Tresra Owner app screens",
    reverse: false,
  },
  {
    badge: "Staffs",
    title: "A cleaner day for your team",
    description:
      "View daily schedules, manage upcoming appointments, and handle each service from the moment it starts to checkout.",
    bgClass: "ecosystem-card-2",
    image: "/assets/card2.png",
    imageAlt: "Tresra Staff app screens",
    reverse: true,
  },
  {
    badge: "Customers",
    title: "Finds your shop and book with ease",
    description:
      "Discover shops, explore services and prices, check availability, and confirm appointments in just a few taps.",
    bgClass: "ecosystem-card-3",
    image: "/assets/card3.png",
    imageAlt: "Tresra Customer app screens",
    reverse: false,
  },
];

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="features-section">
      <div className="max-w-[1352px] mx-auto">
        {/* Section Header */}
        <div className="mb-10 md:mb-14">
          <span className="inline-flex items-center px-3 py-2 rounded-full border border-[#DCDADA] bg-[#FDFDFD] text-[#652eeb] text-body500-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)]">
            Tresra ecosystem
          </span>
          <h2 className="features-heading mt-4 max-w-2xl">
            A connected experience designed for shop owners and their teams, and the customers they serve
          </h2>
        </div>

        {/* 3 Alternating Rows */}
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {ecosystemRows.map((row) => (
            <div key={row.badge} className="ecosystem-row">
              {/* Visual Card */}
              <div
                className={`ecosystem-card ${row.bgClass} ${
                  row.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <motion.img
                  initial="initial"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={liftVariants}
                  src={row.image}
                  alt={row.imageAlt}
                  className="ecosystem-card-image select-none will-change-transform"
                />
              </div>

              {/* Text Content */}
              <div
                className={`flex flex-col items-start gap-3 sm:gap-4 w-full lg:max-w-lg ${
                  row.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <span className="ecosystem-chip">{row.badge}</span>
                <div className="space-y-2">
                  <h3 className="feature-card-heading">{row.title}</h3>
                  <p className="feature-card-description">{row.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
