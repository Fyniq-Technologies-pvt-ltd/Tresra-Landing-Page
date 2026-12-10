"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is Tresra?",
    answer:
      "Tresra is an all-in-one salon management platform that helps you manage appointments, customers, staff, and daily business operations from one place.",
  },
  {
    question: "How much does Tresra cost?",
    answer:
      "Your shop dashboard is free to use during early access, and early adopters can lock in the Growth Plan at ₹999/month forever. Standard plans start from ₹1,499/month.",
  },
  {
    question: "How can I get started?",
    answer:
      "Sign up with Google or your phone number, add your shop details, services, and staff, and start accepting bookings in just a few minutes.",
  },
  {
    question: "Can customers discover my salon and book appointments online?",
    answer:
      "Yes. Your salon profile, service menu, stylist availability, and real-time slots are visible to customers so they can book directly online.",
  },
  {
    question: "What can my staff do with the Tresra staff app?",
    answer:
      "Staff members can view their daily schedules, track upcoming appointments, manage walk-ins, and handle each service through checkout.",
  },
  {
    question: "Can I manage multiple salon branches with Tresra?",
    answer:
      "Yes. With our Pro plan, you can manage multiple salon branches, staff teams, and consolidated analytics from a single account.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="features-section">
      <div className="max-w-[1352px] mx-auto">
        {/* Centered Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="inline-flex items-center px-3.5 py-2 rounded-full border border-[#DCDADA] bg-[#FDFDFD] text-[#652eeb] text-body500-sm shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)]">
            Frequently Asked Questions
          </span>
          <h2 className="features-heading text-center mt-4 max-w-xl mx-auto">
            Your questions covered, Get <br className="hidden sm:block" />
            started today
          </h2>
        </div>

        {/* Accordion List */}
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`faq-item ${
                  isOpen ? "faq-item-open" : "bg-transparent"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="faq-question">
                    {item.question}
                  </span>
                  <span className="w-6 h-6 rounded-[6px] bg-[#201e1e] text-white flex items-center justify-center shrink-0">
                    <motion.svg
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      viewBox="0 0 16 16"
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M8 3.25v9.5M3.25 8h9.5" />
                    </motion.svg>
                  </span>
                </button>

                <div className={`faq-collapse ${isOpen ? "faq-collapse-open" : ""}`}>
                  <div className="faq-collapse-inner">
                    <p className="faq-answer pt-1">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
