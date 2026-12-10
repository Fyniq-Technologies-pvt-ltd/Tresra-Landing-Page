"use client";

import { FadeUp, Stagger } from "./MotionPrimitives";

const testimonials = [
  {
    quote:
      "Finally I can book my stylist directly. No more phone calls or guessing who is available.",
    name: "Vivek.",
    role: "Regular User",
    avatar: "/assets/reviewer2.png",
    borderClass: "border-primary/10",
  },
  {
    quote:
      "No more waiting at salons. Total game changer. I walk in and my chair is ready instantly.",
    name: "Divyam Kashyap.",
    role: "Monthly Member",
    avatar: "/assets/reviewer3.png",
    borderClass: "border-secondary/10",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <FadeUp className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-on-surface mb-3">
            What our community says
          </h2>
          <div className="w-16 h-1.5 bg-primary/20 mx-auto rounded-full" />
        </FadeUp>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className={`glass-card p-6 md:p-8 rounded-[2rem] ${item.borderClass} hover:-translate-y-1 transition-transform duration-300`}
            >
              <div className="flex gap-1 text-yellow-500 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="text-lg md:text-xl font-semibold text-on-surface leading-snug mb-6">
                &quot;{item.quote}&quot;
              </p>
              <div className="flex items-center gap-3">
                <img
                  alt={item.name}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  src={item.avatar}
                />
                <div>
                  <p className="font-bold text-on-surface text-sm">{item.name}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
