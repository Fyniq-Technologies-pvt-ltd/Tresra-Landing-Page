"use client";

import type { DialogVariant } from "./MotionPrimitives";

export function ActionDialog({
  variant,
  onClose,
}: {
  variant: DialogVariant | null;
  onClose: () => void;
}) {
  if (!variant) return null;

  const isCustomerApp = variant === "customer-app";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />

      <div
        className="relative z-10 bg-white/80 backdrop-blur-2xl border border-white/60 rounded-[2rem] shadow-2xl shadow-primary/20 w-full max-w-md items-center text-center p-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[#a78bfa] flex items-center justify-center mb-5 shadow-lg shadow-primary/30">
          <span
            className="material-symbols-outlined text-white text-3xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            rocket_launch
          </span>
        </div>

        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase mb-4">
          {isCustomerApp ? "Launching In June" : "Shop Dashboard Is Live"}
        </div>

        <h2 className="font-black text-on-surface mb-3 tracking-tight text-2xl">
          {isCustomerApp ? "Tresra Customer App" : "Early Bird: ₹999/month, forever"}
        </h2>

        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
          {isCustomerApp ? (
            <>
              Our customer mobile app is launching in <strong>June 2026</strong>. Be first in line to book salons, choose your stylist, and manage appointments right from your phone.
            </>
          ) : (
            <>
              Your shop dashboard is live and completely free to use right now. Register today as an Early Bird to lock in the <strong>Growth Plan at ₹999/month, forever.</strong>
            </>
          )}
        </p>

        <div className="bg-primary/5 rounded-xl p-4 mb-4 text-left w-full border border-primary/10">
          <ul className="text-sm text-on-surface-variant space-y-2">
            {isCustomerApp ? (
              <>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                  <span>Discover nearby salons and book in a few taps</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                  <span>Get launch access as soon as the app goes live in June</span>
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                  <span><strong>Pay nothing during early access</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                  <span>Keep the <strong>₹999/month Growth Plan</strong> price for life</span>
                </li>
              </>
            )}
          </ul>
        </div>

        <p className="text-sm font-bold text-primary mb-6">
          {isCustomerApp ? "Customer app launch: June 2026." : "No payment required today."}
        </p>

        <div className="w-full h-px bg-outline-variant/20 mb-6" />

        {isCustomerApp ? (
          <button
            onClick={onClose}
            className="block w-full bg-primary hover:bg-[#5819db] text-white py-3 rounded-full font-bold text-sm text-center shadow-lg shadow-primary/30 transition-colors"
          >
            Okay, I&apos;ll wait for launch
          </button>
        ) : (
          <a
            href="https://app.tresra.com"
            className="block w-full bg-primary hover:bg-[#5819db] text-white py-3 rounded-full font-bold text-sm text-center shadow-lg shadow-primary/30 transition-colors"
          >
            Go to Dashboard
          </a>
        )}

        <button
          onClick={onClose}
          className="mt-3 text-xs text-on-surface-variant hover:text-primary transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
