"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { DialogVariant } from "./MotionPrimitives";

export function Navbar({
  onOpenDialog,
}: {
  onOpenDialog: (variant: DialogVariant) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 16;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`site-navbar fixed top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md shadow-[0_1px_24px_rgba(101,47,231,0.08)]"
            : "bg-white/95"
        }`}
      >
        <div className="site-navbar-inner">
          <a href="#hero" className="shrink-0">
            <img src="/assets/logo.png" alt="Tresra Logo" className="h-8 w-auto" />
          </a>

          <div className="hidden md:flex items-center gap-2">
            <a className="nav-list-item" href="#features">Features</a>
            <a className="nav-list-item" href="#how-it-works">How it works</a>
            <a className="nav-list-item" href="#faq">FAQ</a>
            <Link className="nav-list-item" href="/contact-us">Contact</Link>
          </div>

          <button
            onClick={() => onOpenDialog("early-bird")}
            className="hidden md:inline-flex nav-cta-btn"
          >
            Sign up / Login
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:text-[#652eeb] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Overlay (slides left-to-right, closes right-to-left) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: "#ffffff" }}
            className="fixed inset-0 z-[90] h-dvh w-screen bg-white flex flex-col justify-between p-6 md:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-200/70">
                <a href="#hero" onClick={() => setMobileMenuOpen(false)}>
                  <img src="/assets/logo.png" alt="Tresra Logo" className="h-8 w-auto" />
                </a>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:text-[#652eeb] transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                <a
                  className="text-xl font-medium text-[#201e1e] hover:text-[#652eeb] transition-colors"
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Features
                </a>
                <a
                  className="text-xl font-medium text-[#201e1e] hover:text-[#652eeb] transition-colors"
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How it works
                </a>
                <a
                  className="text-xl font-medium text-[#201e1e] hover:text-[#652eeb] transition-colors"
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </a>
                <Link
                  className="text-xl font-medium text-[#201e1e] hover:text-[#652eeb] transition-colors"
                  href="/contact-us"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </nav>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDialog("early-bird");
              }}
              className="nav-cta-btn w-full h-12 text-base"
            >
              Sign up / Login
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
