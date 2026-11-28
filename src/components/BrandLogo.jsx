import React from "react";

// Place official logo asset at src/assets/images/logos/sahelion-logo.svg (or .png)
// and import it here when available, preserving aspect ratio without distortion.
export default function BrandLogo({ variant = "light" }) {
  const isDarkSurface = variant === "dark";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-sm font-display text-base font-bold tracking-tight ${
          isDarkSurface
            ? "bg-warm-ivory text-deep-green"
            : "bg-forest-green text-warm-ivory"
        }`}
        aria-hidden="true"
      >
        SA
      </span>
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