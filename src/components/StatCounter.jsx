import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function StatCounter({
  value,
  prefix = "",
  suffix = "",
  label,
  duration = 1400,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? value : 0
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isInView, prefersReducedMotion, value, duration]);

  return (
    <div
      ref={ref}
      className="rounded-sm border border-white/15 bg-white/5 p-6 backdrop-blur-xs"
    >
      <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-warm-orange">
        {prefix}
        {displayValue}
        {suffix}
      </p>
      <p className="mt-2 text-sm sm:text-base font-medium leading-snug text-soft-sage">
        {label}
      </p>
    </div>
  );
}