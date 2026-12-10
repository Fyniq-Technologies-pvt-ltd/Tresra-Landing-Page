"use client";

import { FadeUp, HoverCard, Stagger } from "./MotionPrimitives";

const categories = [
  {
    title: "Haircut & Styling",
    subtitle: "Precision cuts, modern styles",
    icon: "content_cut",
    imgSrc: "https://images.unsplash.com/photo-1759134198561-e2041049419c?q=80&w=400&auto=format&fit=crop",
  },
  {
    title: "Skincare & Facials",
    subtitle: "Professional-grade treatments",
    icon: "spa",
    imgSrc: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=400&auto=format&fit=crop",
  },
  {
    title: "Beauty & Makeup",
    subtitle: "From everyday to editorial.",
    icon: "brush",
    imgSrc: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=400&auto=format&fit=crop",
  },
  {
    title: "Grooming",
    subtitle: "Beard, body & beyond",
    icon: "check",
    imgSrc: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop",
  },
  {
    title: "Nails & Wellness",
    subtitle: "Manicure, pedicure & spa",
    icon: "water_drop",
    imgSrc: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=400&auto=format&fit=crop",
  },
  {
    title: "Color & Treatment",
    subtitle: "Bold transformations, precise results",
    icon: "palette",
    imgSrc: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop",
  },
];

export function CategoriesSection() {
  return (
    <section id="categories" className="py-24 md:py-32 bg-[#fcf4ff] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none flex flex-wrap gap-24 justify-center items-center opacity-[0.03] select-none text-[#37274d] mix-blend-multiply flex-col sm:flex-row">
        <span className="text-[25rem] font-serif leading-none mt-[-10%] ml-[-10%]">T</span>
        <span className="text-[30rem] font-serif leading-none mt-[20%]">T</span>
        <span className="text-[25rem] font-serif leading-none mt-[-5%] mr-[-10%]">T</span>
        <span className="text-[20rem] font-serif leading-none mt-[40%] ml-[10%]">T</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <FadeUp className="text-center mb-16">
          <div className="inline-block text-[#652fe7] text-[10px] font-extrabold tracking-[0.2em] uppercase mb-4">
            Services
          </div>
          <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-[#37274d] mb-4">
            Every service. One platform.
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            From everyday grooming to complete transformations —<br className="hidden md:block" /> all under Tresra.
          </p>
        </FadeUp>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <HoverCard
              key={category.title}
              className="bg-white/80 backdrop-blur-2xl border border-[#baa4d3]/15 p-7 rounded-[2rem] shadow-[0_10px_40px_rgb(101,47,231,0.05)] relative overflow-hidden group transition-all duration-500 min-h-[310px] flex flex-col justify-end z-10"
            >
              <div className="absolute top-5 right-5 w-[168px] h-[168px] md:w-40 md:h-40 rounded-[1.5rem] overflow-hidden shadow-lg z-10 group-hover:scale-105 transition-transform duration-700">
                <img src={category.imgSrc} alt={category.title} className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-10 right-0 w-28 h-32 md:w-32 md:h-36 bg-white/40 backdrop-blur-xl border border-[rgba(186,164,211,0.4)] rounded-l-[1rem] z-20 translate-x-2 shadow-[0_8px_32px_rgba(0,0,0,0.05)] group-hover:-translate-x-1 transition-all duration-500" />

              <div className="relative z-30 max-w-[70%] mt-32">
                <div className="w-6 h-6 bg-gradient-to-br from-[#652fe7] to-[#a98fff] rounded-full flex items-center justify-center mb-3 shadow-[0_0_12px_rgba(101,47,231,0.4)]">
                  <span className="material-symbols-outlined text-white text-[12px] font-bold">
                    {category.icon}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#37274d] mb-1 tracking-tight">
                  {category.title}
                </h3>
                <p className="text-[13px] text-slate-500 font-medium leading-snug">
                  {category.subtitle}
                </p>
              </div>
            </HoverCard>
          ))}
        </Stagger>

        <FadeUp>
          <p className="text-center text-sm font-bold text-slate-500 mt-16 tracking-wide">
            More categories coming soon — wellness, tattoo, lashes &amp; more.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
