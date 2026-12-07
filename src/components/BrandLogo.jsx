import React from "react";
import sahelionLogo from "../assets/images/logos/sahelion-logo.png";

export default function BrandLogo({ variant = "light" }) {
  const isDarkSurface = variant === "dark";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src={sahelionLogo}
        alt="Sahelion Africa Group Logo"
        className="h-15 w-auto shrink-0 object-contain"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-sm sm:text-base font-bold tracking-tight ${
            isDarkSurface ? "text-warm-ivory" : "text-deep-green"
          }`}
        >
          Sahelion Africa Group
        </span>
        <span
          className={`text-[10px] font-medium tracking-[0.14em] uppercase ${
            isDarkSurface ? "text-soft-sage/90" : "text-charcoal/75"
          }`}
        >
          Evidence • Innovation • Impact
        </span>
      </span>
    </span>
  );
}
