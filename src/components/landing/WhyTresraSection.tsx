const painCards = [
  {
    icon: "person",
    imgSrc: "/assets1.png",
    imgAlt: "Barber missing visual",
    imgClass: "scale-[1.15] group-hover:scale-[1.20]",
    title: "Your preferred stylist wasn't available",
    description:
      "You showed up expecting the professional you trust, only to find out they were busy, off, or already booked.",
  },
  {
    icon: "schedule",
    imgSrc: "/assets2.png",
    imgAlt: "Waiting visual",
    imgClass: "scale-[1.15] group-hover:scale-[1.20]",
    title: "You had to wait without clarity",
    description:
      "A quick visit became an unpredictable queue that consumed the part of the day you had planned.",
  },
  {
    icon: "block",
    imgSrc: "/asset3.png",
    imgAlt: "Wrong barber visual",
    imgClass: "scale-[1.25] group-hover:scale-[1.3]",
    title: "You settled for someone you didn't choose",
    description:
      "When choice disappears, the result feels random and the whole experience stops feeling personal.",
  },
];

export function WhyTresraSection() {
  return (
    <section
      id="why-tresra"
      className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#f8f5fe] via-[#fbfcff] to-[#f4effc]"
    >
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-secondary/5 rounded-[100%] blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-[1100px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="w-full lg:w-[35%] flex flex-col items-start pt-4 lg:pt-8 shrink-0">
            <div className="bg-[#ede8fc] text-[#6b47dc] px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase mb-6">
              Relatable Pain
            </div>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-on-surface mb-8 tracking-tight leading-[1.1]">
              Ever walked into <br className="hidden lg:block" />
              a <span className="text-primary tracking-tight">salon or studio</span> and:
            </h2>

            <ul className="space-y-6 mb-8 w-full">
              <li className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-[#f0eaff] flex items-center justify-center shrink-0 shadow-sm border border-white/50">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'wght' 300" }}>person</span>
                </div>
                <span className="text-base font-bold text-slate-800 leading-snug">Your preferred stylist wasn&apos;t available</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-[#f0eaff] flex items-center justify-center shrink-0 shadow-sm border border-white/50">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'wght' 300" }}>schedule</span>
                </div>
                <span className="text-base font-bold text-slate-800 leading-snug">You had to wait without clarity</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-[#f0eaff] flex items-center justify-center shrink-0 shadow-sm border border-white/50">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'wght' 300" }}>block</span>
                </div>
                <span className="text-base font-bold text-slate-800 leading-snug">
                  You settled for someone<br className="hidden md:block" /> you didn&apos;t choose
                </span>
              </li>
            </ul>

            <p className="text-slate-500 text-base leading-relaxed mb-6">
              Grooming should feel controlled. Not random. You deserve clarity before you even leave home.
            </p>

            <div className="bg-[#ede8fc] text-[#6b47dc] px-5 py-2 rounded-full font-bold text-xs shadow-sm transition-transform hover:scale-105 cursor-pointer">
              That&apos;s broken.
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[65%] flex flex-col gap-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-stretch">
              {painCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white/70 backdrop-blur-xl rounded-[1.5rem] p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col h-full relative group hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-[#f0eaff] flex items-center justify-center mb-3 shrink-0">
                    <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'wght' 300" }}>
                      {card.icon}
                    </span>
                  </div>
                  <div className="mb-4 h-[120px] flex justify-center items-center relative w-full overflow-hidden rounded-xl bg-gradient-to-b from-transparent to-black/5 shrink-0">
                    <img
                      src={card.imgSrc}
                      alt={card.imgAlt}
                      className={`object-cover w-full h-full ${card.imgClass} transition-transform duration-500 origin-center mix-blend-multiply`}
                    />
                  </div>
                  <div className="flex flex-col flex-1">
                    <h3 className="text-[1.1rem] font-extrabold text-slate-800 mb-2 leading-tight tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/80 backdrop-blur-2xl border border-white rounded-[1.5rem] p-4 lg:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_15px_40px_rgb(0,0,0,0.06)] relative z-10 w-full mx-auto">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-10 h-10 bg-[#744fe3] text-white rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-[#744fe3]/40">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified_user
                  </span>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-[0.95rem] xl:text-[1.1rem] font-extrabold text-slate-800 mb-0.5 leading-tight tracking-tight">
                    Grooming should feel controlled. Not random.
                  </h4>
                  <p className="text-[10px] md:text-xs text-slate-500 font-medium tracking-wide">
                    You deserve clarity before you leave home.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-end gap-1.5 text-[#6b47dc] font-extrabold text-xs md:text-sm whitespace-nowrap bg-[#f4f0fd] px-4 py-2 rounded-xl shrink-0">
                Waiting is not premium.
                <span className="text-lg leading-none">✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
