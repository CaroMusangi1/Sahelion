import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  EXPERIENCE_STATS,
} from "../data/company";

function AnimatedCounter({ value, prefix = "", suffix = "", shouldAnimate }) {
  const [displayValue, setDisplayValue] = useState(shouldAnimate ? 0 : value);

  useEffect(() => {
    if (!shouldAnimate) {
      setDisplayValue(value);
      return;
    }

    let frameId;
    const durationMs = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, value]);

  return (
    <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-warm-orange">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-stats-heading"
      className="bg-deep-green text-warm-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange mb-3">
            Track Record &amp; Experience
          </p>
          <h2
            id="experience-stats-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white"
          >
            Proven MEL  and Advisory Experience Across Contexts
          </h2>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-y border-warm-ivory/15 py-10">
          {EXPERIENCE_STATS.map((stat) => (
            <div key={stat.id} className="flex flex-col justify-between">
              <dt className="order-2 mt-2 text-sm sm:text-base text-soft-sage">
                {stat.label}
              </dt>
              <dd className="order-1">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  shouldAnimate={isInView && !prefersReducedMotion}
                />
              </dd>
            </div>
          ))}
        </dl>
              </div>
    </section>
  );
}