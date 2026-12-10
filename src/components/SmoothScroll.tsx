"use client";

import { useEffect } from "react";

/**
 * Provides smooth, soft-braking inertial scrolling across desktop wheel events
 * and anchor links while keeping touch devices on native momentum scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchDevice) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 16.667, 2.5) : 1;
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.25) {
        currentY = targetY;
        window.scrollTo({ top: targetY, behavior: "instant" });
        rafId = null;
        lastTime = 0;
        return;
      }

      // Exponential damping gives a smooth "soft-brake" deceleration curve
      const factor = 1 - Math.exp(-0.085 * dt);
      currentY += diff * factor;

      const snappedY = Math.round(currentY * dpr) / dpr;
      window.scrollTo({ top: snappedY, behavior: "instant" });
      rafId = window.requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (rafId === null) {
        currentY = window.scrollY;
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest("textarea, select, [data-native-scroll='true']")) return;

      e.preventDefault();

      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 16;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      targetY = Math.min(getMaxScroll(), Math.max(0, targetY + deltaY));
      startAnimation();
    };

    const onScroll = () => {
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const destination = document.querySelector(href);
      if (!destination) return;

      e.preventDefault();
      const top = destination.getBoundingClientRect().top + window.scrollY - 72;
      targetY = Math.min(getMaxScroll(), Math.max(0, top));
      startAnimation();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onAnchorClick);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
