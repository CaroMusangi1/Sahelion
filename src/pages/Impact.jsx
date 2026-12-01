import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";

const IMPACT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80";

const TRACK_RECORD_METRICS = [
  {
    prefix: "USD ",
    value: 22,
    suffix: "M+",
    label: "Donor & institutional portfolios supported by senior team members",
  },
  {
    prefix: "",
    value: 5,
    suffix: " Agencies",
    label: "Aligned under one harmonised multi-partner MEL framework",
  },
  {
    prefix: "",
    value: 6,
    suffix: " Pillars",
    label: "Integrated advisory, evaluation, data science & capacity services",
  },
  {
    prefix: "",
    value: 4,
    suffix: " Sub-Regions",
    label: "Active technical reach across East, West, Central & Southern Africa",
  },
];

const IMPACT_DIMENSIONS = [
  {
    sector: "Governance & Public Policy",
    title: "Evidence-Backed Policy & Budget Decisions",
        highlight: "Harmonised cross-agency accountability systems",
  },
  {
    sector: "Climate & Food Systems",
    title: "Agro-Ecology & Resilience Measurement",
        highlight: "Farm-level sustainability & climate metrics",
  },
  {
    sector: "Health, Education & GESI",
    title: "Disability- & Gender-Disaggregated Equity",
        highlight: "100% GESI & disability-disaggregated study designs",
  },
  {
    sector: "MEL Systems & Digital Tools",
    title: "Institutional Systems Teams Own & Run",
       highlight: "Built for long-term internal team ownership",
  },
];

const SELECTED_ASSIGNMENTS = [
  {
    region: "East Africa",
    sector: "MERLI & Consortium Governance",
    title: "Multi-Agency Consortium MEL Harmonisation",
        outcome:
      "Unified quarterly reporting and comparable outcome tracking across all consortium partners.",
  },
  {
    region: "East & Southern Africa",
    sector: "Climate & Sustainable Food Systems",
    title: "Agro-Ecological Transition & Resilience Assessment",
        outcome:
      "Actionable farm-level evidence guiding extension services and donor climate financing.",
  },
  {
    region: "East Africa",
    sector: "Health, WASH & Social Inclusion",
    title: "Inclusive Community Health & WASH Baseline Evaluation",
       outcome:
      "Established defensible baseline benchmarks and equity targets for multi-year implementation.",
  },
  {
    region: "East & West Africa",
    sector: "Economic & Market Systems Advisory",
    title: "Agricultural Value Chain & Market Systems Diagnostic",
        outcome:
      "Targeted investment recommendations adopted by development partners and private-sector actors.",
  },
];

function AnimatedMetricCard({ prefix = "", value, suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setCount(value);
      return;
    }

    const duration = 1400;
    let startTime = null;
    let frameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <div
      ref={ref}
      className="rounded-sm border border-white/15 bg-white/5 p-6"
    >
      <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-warm-orange">
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm sm:text-base font-medium leading-snug text-soft-sage">
        {label}
      </p>
    </div>
  );
}

export default function Impact() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Our Impact | Sahelion Africa Group Ltd";
  }, []);

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: "easeOut" },
      };

  return (
    <div>
      {/* A. Hero */}
      <section
        aria-labelledby="impact-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-75"
          style={{ backgroundImage: `url(${IMPACT_HERO_IMAGE})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-green/90 via-deep-green/75 to-forest-green/50"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <motion.div {...heroMotionProps} className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-warm-orange mb-3">
              Evidence to Action Across Africa
            </p>
            <h1
              id="impact-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              Our Impact
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Measuring what works, strengthening institutions, and turning
              rigorous evidence into lasting social, economic, and
              environmental outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Leadership Track Record Highlights */}
      <section
        aria-labelledby="track-record-heading"
        className="bg-deep-green py-14 sm:py-16 border-t border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange mb-2">
              Team Leadership Track Record
            </p>
            <h2
              id="track-record-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-white"
            >
              Proven Experience Across African Development Portfolios
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRACK_RECORD_METRICS.map((item) => (
              <AnimatedMetricCard
                key={item.label}
                prefix={item.prefix}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. Four Dimensions of Impact */}
      <section
        aria-labelledby="impact-pillars-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Where Evidence Matters"
              title="Four Dimensions of Impact"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {IMPACT_DIMENSIONS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-sm border border-deep-green/15 bg-white p-6 sm:p-8"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange">
                    {item.sector}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-deep-green">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/85">
                    {item.statement}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-deep-green/10 flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest-green">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.highlight}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Representative Team-Led Engagements */}
      <section
        aria-labelledby="engagements-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Selected Experience"
              title="Representative Team-Led Assignments"
              description="Examples of evaluations, diagnostics, and MEL systems led by our senior practitioners across Africa."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SELECTED_ASSIGNMENTS.map((work) => (
              <article
                key={work.title}
                className="rounded-sm border border-deep-green/12 bg-white p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-sm bg-deep-green px-2.5 py-1 font-display text-xs font-bold text-white">
                      {work.region}
                    </span>
                    <span className="font-display text-xs font-bold tracking-wider uppercase text-warm-orange">
                      {work.sector}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-deep-green">
                    {work.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                    {work.scope}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-deep-green/10">
                  <p className="text-xs sm:text-sm font-semibold text-deep-green">
                    <span className="text-forest-green">Outcome: </span>
                    {work.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Final CTA */}
      <CTASection
        heading="Partner with us to measure and scale your impact"
        supportingText="Connect with our Nairobi team to discuss evaluations, MEL systems, or policy research."
        buttonLabel="Get in Touch"
        buttonTo="/contact"
      />
    </div>
  );
}