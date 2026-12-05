
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { FiCheckCircle, FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";

const IMPACT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80";

// Track Record Metrics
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

// Four Dimensions of Impact
const IMPACT_DIMENSIONS = [
  {
    number: "01",
    sector: "Governance & Public Policy",
    title: "Better Policy Decisions",
    highlight: "Cross-agency accountability systems",
  },
  {
    number: "02",
    sector: "Climate & Food Systems",
    title: "Climate Resilience",
    highlight: "Farm-level sustainability metrics",
  },
  {
    number: "03",
    sector: "Health, Education & GESI",
    title: "Inclusive Development",
    highlight: "Gender and disability-disaggregated studies",
  },
  {
    number: "04",
    sector: "MEL Systems & Digital Tools",
    title: "Stronger Institutions",
    highlight: "Systems built for lasting team ownership",
  },
];

// Representative Team-Led Assignments
const SELECTED_ASSIGNMENTS = [
  {
    number: "01",
    region: "East Africa",
    sector: "MERLI & Consortium Governance",
    title: "Multi-Agency MEL Harmonisation",
    outcome:
      "Unified reporting and comparable outcomes across consortium partners.",
  },
  {
    number: "02",
    region: "East & Southern Africa",
    sector: "Climate & Sustainable Food Systems",
    title: "Agro-Ecological Resilience Assessment",
    outcome:
      "Farm-level evidence informing extension services and climate financing.",
  },
  {
    number: "03",
    region: "East Africa",
    sector: "Health, WASH & Social Inclusion",
    title: "Community Health & WASH Evaluation",
    outcome:
      "Baseline benchmarks and equity targets for multi-year programmes.",
  },
  {
    number: "04",
    region: "East & West Africa",
    sector: "Economic & Market Systems Advisory",
    title: "Agricultural Market Systems Diagnostic",
    outcome:
      "Investment recommendations for development partners and private-sector actors.",
  },
];

// Reusable entrance animation
const revealUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

// Animated Track Record Metric
function AnimatedMetricCard({
  prefix = "",
  value,
  suffix = "",
  label,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(
    prefersReducedMotion ? value : 0
  );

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

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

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
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      whileHover={prefersReducedMotion ? {} : { y: -5 }}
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
    </motion.div>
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
        transition: {
          duration: 1,
          ease: "easeOut",
        },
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
          style={{
            backgroundImage: `url(${IMPACT_HERO_IMAGE})`,
          }}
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
              rigorous evidence into lasting social, economic and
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

          <div className="mb-10">
            <SectionHeading
              eyebrow="Where Evidence Matters"
              title="Four Dimensions of Impact"
              description="Driving meaningful change across interconnected development priorities."
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {IMPACT_DIMENSIONS.map((item) => (
              <motion.article
                key={item.number}
                variants={revealUp}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -7,
                        transition: { duration: 0.25 },
                      }
                }
                className="group relative overflow-hidden rounded-sm border border-deep-green/15 bg-white p-6 sm:p-8 transition-shadow duration-300 hover:shadow-xl"
              >
                {/* Decorative number */}
                <div className="flex items-start justify-between">
                  <span className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange">
                    {item.sector}
                  </span>

                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-deep-green/10 transition-colors duration-300 group-hover:text-warm-orange/30">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-deep-green">
                  {item.title}
                </h3>

                {/* Animated underline */}
                <div className="mt-4 h-1 w-10 bg-warm-orange transition-all duration-500 group-hover:w-20" />

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-forest-green">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />

                  <span>{item.highlight}</span>
                </div>

                {/* Decorative background accent */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-soft-sage/40 transition-transform duration-500 group-hover:scale-150"
                />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* D. Representative Team-Led Assignments */}
      <section
        aria-labelledby="engagements-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-10">
            <SectionHeading
              eyebrow="Selected Experience"
              title="Representative Team-Led Assignments"
              description="Selected work across regions and development sectors."
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {SELECTED_ASSIGNMENTS.map((work) => (
              <motion.article
                key={work.number}
                variants={revealUp}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.25 },
                      }
                }
                className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-deep-green/12 bg-white p-6 sm:p-8 transition-shadow duration-300 hover:shadow-xl"
              >
                <div>
                  {/* Number and region */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-sm bg-deep-green px-3 py-1.5 font-display text-xs font-bold text-white">
                      {work.region}
                    </span>

                    <span className="font-display text-3xl font-extrabold text-deep-green/10 transition-colors duration-300 group-hover:text-warm-orange/40">
                      {work.number}
                    </span>
                  </div>

                  {/* Sector */}
                  <p className="mt-5 font-display text-xs font-bold tracking-[0.13em] uppercase text-warm-orange">
                    {work.sector}
                  </p>

                  {/* Assignment */}
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug text-deep-green">
                    {work.title}
                  </h3>
                </div>

                {/* Outcome */}
                <div className="mt-6 border-t border-deep-green/10 pt-5">
                  <div className="flex items-start gap-3">
                    <FiCheckCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest-green"
                      aria-hidden="true"
                    />

                    <p className="text-sm leading-relaxed text-charcoal/85">
                      {work.outcome}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <motion.span
                      animate={
                        prefersReducedMotion
                          ? {}
                          : { x: [0, 4, 0] }
                      }
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                      className="text-forest-green"
                    >
                      <FiArrowUpRight
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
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
