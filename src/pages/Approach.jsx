// src/pages/Approach.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiCheckCircle, FiSliders } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import {
  COMPANY_INFO,
  APPROACH_DETAILED_STAGES,
  DATA_QUALITY_PILLARS,
} from "../data/company";

const APPROACH_HERO_IMAGE =
  "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const APPROACH_FIELD_PHOTO =
  "https://images.unsplash.com/photo-1764250766584-c0259d99908f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const COMMITMENTS = [
  {
    title: "Decision-First",
    text: "Every metric maps to a real decision.",
  },
  {
    title: "Mixed-Methods",
    text: "Quantitative rigour + field context.",
  },
  {
    title: "Team Ownership",
    text: "Tools and skills your team keeps.",
  },
];

const STAGE_COLORS = [
  "#143d29", // deep-green
  "#1f5c3d", // forest-green
  "#d97724", // warm-orange
  "#2c6e49",
  "#c4651a",
];

function MethodologyPieChart({ stages, selectedStep, onSelectStep, prefersReducedMotion }) {
  const count = stages.length;
  const sliceAngle = 360 / count;
  const activeStage = stages[selectedStep] || stages[0];

  const polarToCartesian = (cx, cy, r, angleDeg) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const createSlicePath = (cx, cy, outerR, innerR, startAngle, endAngle) => {
    const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
    const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
    const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
    const innerStart = polarToCartesian(cx, cy, innerR, startAngle);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return [
      `M ${outerStart.x} ${outerStart.y}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
      `L ${innerEnd.x} ${innerEnd.y}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
      "Z",
    ].join(" ");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Interactive Methodology Pie Chart */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          <svg
            viewBox="0 0 280 280"
            className="w-full h-full drop-shadow-sm"
            role="img"
            aria-label="Interactive pie chart of the five methodology stages"
          >
            {stages.map((stage, idx) => {
              const startAngle = idx * sliceAngle + 1.5;
              const endAngle = (idx + 1) * sliceAngle - 1.5;
              const isActive = idx === selectedStep;
              const midAngle = startAngle + (endAngle - startAngle) / 2;
              const shiftDist = isActive && !prefersReducedMotion ? 7 : 0;
              const shift = polarToCartesian(0, 0, shiftDist, midAngle);
              const labelPos = polarToCartesian(140, 140, 96, midAngle);

              return (
                <motion.g
                  key={stage.step}
                  animate={
                    prefersReducedMotion
                      ? {}
                      : { x: shift.x, y: shift.y, scale: isActive ? 1.02 : 1 }
                  }
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  style={{ transformOrigin: "140px 140px" }}
                  className="cursor-pointer"
                  onClick={() => onSelectStep(idx)}
                >
                  <path
                    d={createSlicePath(140, 140, 128, 46, startAngle, endAngle)}
                    fill={STAGE_COLORS[idx % STAGE_COLORS.length]}
                    opacity={isActive ? 1 : 0.72}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#ffffff"
                    className="pointer-events-none select-none font-display text-[11px] font-bold"
                  >
                    {stage.step}
                  </text>
                </motion.g>
              );
            })}

            {/* Center Hub */}
            <circle
              cx="140"
              cy="140"
              r="42"
              fill="#ffffff"
              stroke="#143d29"
              strokeOpacity="0.15"
              strokeWidth="2"
            />
            <text
              x="140"
              y="135"
              textAnchor="middle"
              fill="#143d29"
              className="select-none font-display text-[13px] font-extrabold"
            >
              {activeStage.step}/0{count}
            </text>
            <text
              x="140"
              y="151"
              textAnchor="middle"
              fill="#4b5563"
              className="select-none font-display text-[9px] font-semibold uppercase tracking-wider"
            >
              {activeStage.title}
            </text>
          </svg>
        </div>

        {/* Step Pills */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {stages.map((stage, idx) => {
            const isActive = idx === selectedStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`rounded-sm px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-deep-green text-warm-ivory"
                    : "bg-white text-deep-green border border-deep-green/15 hover:bg-soft-sage/60"
                }`}
              >
                {stage.step} {stage.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Methodology Step Details */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.step}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? {} : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="rounded-sm border border-deep-green/15 bg-warm-ivory p-6 sm:p-8"
          >
            <span className="font-display text-xs font-bold uppercase tracking-widest text-warm-orange">
              Step {activeStage.step} of 0{count}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-deep-green">
              {activeStage.title}
            </h3>
            <p className="mt-1 font-display text-sm font-semibold text-forest-green">
              {activeStage.subtitle}
            </p>

            <div className="mt-5 pt-4 border-t border-deep-green/10">
              <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-charcoal/70 mb-3">
                Key Outputs
              </p>
              <ul className="space-y-2.5">
                {activeStage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm bg-white p-3 border border-deep-green/10 text-sm text-charcoal"
                  >
                    <FiCheckCircle
                      className="mt-0.5 h-4 w-4 text-forest-green shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Approach() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStep, setSelectedStep] = useState(0);

  useEffect(() => {
    document.title = "Our Approach | Sahelion Africa Group Ltd";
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
        aria-labelledby="approach-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${APPROACH_HERO_IMAGE})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-green/90 via-deep-green/75 to-forest-green/50"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <motion.div {...heroMotionProps} className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-warm-orange mb-3">
              {COMPANY_INFO.brandStatement}
            </p>
            <h1
              id="approach-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              Our Approach
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Clear methods and practical evidence built for African decisions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Compact Philosophy + Visual */}
      <section
        aria-labelledby="philosophy-heading"
        className="bg-warm-ivory py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="How We Work"
                title="Global Standards, Local Context"
                description="Credible methods paired with practical field insight."
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {COMMITMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-sm bg-white p-4 border border-deep-green/12"
                  >
                    <h2 className="font-display text-sm font-bold text-deep-green">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src={APPROACH_FIELD_PHOTO}
                alt="Field research and team strategy review"
                className="h-60 w-full rounded-sm object-cover border border-deep-green/15 sm:h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* C. Five-Stage Methodology Pie Chart */}
      <section
        aria-labelledby="five-stage-heading"
        className="bg-white py-14 sm:py-18 border-y border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <SectionHeading
              eyebrow="Step by Step"
              title="Five-Stage Delivery"
              description="Click a pie slice or step pill to explore each stage."
            />
          </div>

          <MethodologyPieChart
            stages={APPROACH_DETAILED_STAGES}
            selectedStep={selectedStep}
            onSelectStep={setSelectedStep}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </section>

      {/* D. Data Quality Assurance */}
      <section
        aria-labelledby="dqa-heading"
        className="bg-soft-sage py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Quality First"
              title="Data Quality Assurance"
              description="Four checks protecting every dataset from collection to sign-off."
            />
            <div className="inline-flex items-center gap-2 self-start rounded-sm bg-deep-green px-4 py-2 font-display text-xs font-bold tracking-wider uppercase text-white">
              <FiSliders
                className="h-4 w-4 text-warm-orange"
                aria-hidden="true"
              />
              <span>Audited Data</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DATA_QUALITY_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                whileHover={prefersReducedMotion ? {} : { y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-sm bg-white p-5 border border-deep-green/12"
              >
                <span className="font-display text-xs font-extrabold text-warm-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-deep-green">
                  {pillar.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Final CTA */}
      <CTASection
        heading="Planning a study or MEL system?"
        supportingText="Let's scope a clear, practical approach around your goals."
        buttonLabel="Start a Conversation"
        buttonTo="/contact"
      />
    </div>
  );
}