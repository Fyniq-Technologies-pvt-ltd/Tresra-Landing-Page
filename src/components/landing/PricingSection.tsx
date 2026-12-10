"use client";

import { FadeUp } from "./MotionPrimitives";

const plans = [
  {
    name: "Starter",
    description: "Good enough to run, but limited to grow. For small salons / single owner setups.",
    price: "₹1499",
    highlighted: false,
    features: [
      "Single shop",
      "Basic booking management",
      "Customer records",
      "Limited staff (1–2)",
      "Basic dashboard (today / weekly view)",
    ],
  },
  {
    name: "Growth",
    badge: "Most Important Plan",
    description:
      "This is what you actually need to run your business properly. For serious salons with daily traffic.",
    price: "₹1999",
    highlighted: true,
    features: [
      "Everything in Starter",
      "Unlimited bookings",
      "Full staff management",
      "Customer history + repeat tracking",
      "Basic analytics (revenue, peak hours, etc.)",
      "Priority support",
    ],
  },
  {
    name: "Pro",
    description:
      "This helps you scale, not just operate. For high-volume / multi-branch / ambitious salons.",
    price: "₹2499",
    highlighted: false,
    features: [
      "Everything in Growth",
      "Multi-branch support",
      "Advanced analytics (trends, insights)",
      "Marketing tools (offers, reminders)",
      "Future integrations (payments, reports, exports)",
    ],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32 relative overflow-hidden bg-[#fcf4ff]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-full bg-gradient-to-b from-white via-[#faf5ff] to-[#fcf4ff] opacity-80 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-br from-[#f3e8ff]/60 via-[#fdf4ff]/40 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <FadeUp className="text-center mb-16">
          <div className="inline-block text-[#9254f3] text-[10px] font-extrabold tracking-[0.2em] uppercase mb-4">
            Pricing
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-[#37274d] mb-4">
            Simple, transparent pricing.
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Choose the perfect plan to run and grow your salon.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan) =>
            plan.highlighted ? (
              <div
                key={plan.name}
                className="bg-gradient-to-br from-[#e4ccff] to-[#f6edff] border border-white p-8 rounded-[2rem] shadow-[0_15px_40px_rgb(101,47,231,0.15)] relative flex flex-col md:-translate-y-4"
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#9254f3] text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg shadow-[#9254f3]/30 whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}
                <h3 className="text-2xl font-extrabold text-[#37274d] mb-2 tracking-tight mt-2">
                  {plan.name}
                </h3>
                <p className="text-[13px] text-[#37274d]/70 font-medium leading-relaxed mb-8">
                  {plan.description}
                </p>
                <div className="mb-8 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-[#9254f3] tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-[13px] text-[#37274d]/60 font-bold mb-1">/ month</span>
                </div>
                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#9254f3] text-[16px] font-bold mt-0.5">
                        check
                      </span>
                      <span className="text-[14px] text-[#37274d]/90 font-bold">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div
                key={plan.name}
                className="bg-white/60 backdrop-blur-2xl border border-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(146,84,243,0.04)] hover:-translate-y-1 transition-transform duration-300 flex flex-col"
              >
                <h3 className="text-2xl font-extrabold text-[#37274d] mb-2 tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-[13px] text-slate-500 font-medium leading-relaxed mb-8">
                  {plan.description}
                </p>
                <div className="mb-8 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-[#37274d] tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-[13px] text-slate-500 font-bold mb-1">/ month</span>
                </div>
                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#9254f3] text-[16px] font-bold mt-0.5">
                        check
                      </span>
                      <span className="text-[14px] text-slate-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
