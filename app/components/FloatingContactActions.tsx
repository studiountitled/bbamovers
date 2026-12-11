"use client";

import { useEffect, useState } from "react";
import { displayPhone } from "@/lib/seo";

export default function FloatingContactActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 240);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <div className="glass-card fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full p-2 shadow-[0_12px_32px_rgba(58,31,20,0.2)] sm:bottom-6 sm:right-6 sm:gap-3 sm:p-3">
      <a
        aria-label={`Call BBA Movers at ${displayPhone}`}
        className="outline-button rounded-full px-4 py-3 text-sm font-semibold sm:px-5"
        href="tel:13349122747"
      >
        <span className="sm:hidden">Call</span>
        <span className="hidden sm:inline">Call {displayPhone}</span>
      </a>
      <a
        aria-label="Request a moving quote"
        className="cta-button whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold sm:px-5"
        href="/#quote"
      >
        <span className="sm:hidden">Quote</span>
        <span className="hidden sm:inline">Request a Quote</span>
      </a>
    </div>
  );
}
