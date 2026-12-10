const solutionSteps = [
  {
    step: "1",
    icon: "storefront",
    colorClass: "bg-primary shadow-primary/20",
    iconColorClass: "text-primary",
    title: "Choose your salon or studio",
    description:
      "Find top-rated spots in your neighborhood. See verified photos, services, and client galleries.",
  },
  {
    step: "2",
    icon: "content_cut",
    colorClass: "bg-secondary shadow-secondary/20",
    iconColorClass: "text-secondary",
    title: "Select your stylist or expert",
    description:
      "Browse individual profiles and portfolios. Pick the professional who nails exactly what you're after.",
  },
  {
    step: "3",
    icon: "event_available",
    colorClass: "bg-tertiary shadow-tertiary/20",
    iconColorClass: "text-tertiary",
    title: "Book your exact time",
    description:
      "See real-time schedules. Pick your slot, confirm, and walk in ready. No waiting. No surprises.",
  },
];

export function SolutionSection() {
  return (
    <section
      id="control"
      className="py-16 md:py-24 hero-gradient relative overflow-hidden border-b border-outline-variant/10"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-on-surface mb-4">
            Tresra gives you full control.
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Three simple steps to the grooming experience you actually want, exactly when you want it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {solutionSteps.map((item) => (
            <div
              key={item.step}
              className="glass-card p-7 rounded-[1.5rem] relative group hover:-translate-y-2 transition-all duration-500"
            >
              <div
                className={`absolute -top-5 left-7 ${item.colorClass} text-white w-10 h-10 rounded-[1rem] flex items-center justify-center text-lg font-black shadow-lg`}
              >
                {item.step}
              </div>
              <div className="mb-6">
                <span
                  className={`material-symbols-outlined text-4xl ${item.iconColorClass}`}
                  style={{ fontVariationSettings: "'wght' 300" }}
                >
                  {item.icon}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-on-surface mb-3">{item.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
