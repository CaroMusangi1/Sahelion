import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiArrowDown, FiCheckCircle } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import StatsSection from "../components/StatsSection";
import TrustedBySection from "../components/TrustedBySection";
import CTASection from "../components/CTASection";

import {
  COMPANY_INFO,
  WHY_SAHELION,
  APPROACH_STAGES,
} from "../data/company";
import { SERVICES } from "../data/services";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1600&q=80";

const INTRO_IMAGE =
  "https://plus.unsplash.com/premium_photo-1733317248765-0b0da954e7fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const FIELD_IMAGE =
  "https://images.unsplash.com/photo-1563906267088-b029e7101114?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

function WhySahelionPieWheel({ items, prefersReducedMotion }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const count = items.length;
  const sliceAngle = 360 / count;
  const activeItem = items[activeIndex] || items[0];

  React.useEffect(() => {
    if (paused || prefersReducedMotion || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion, count]);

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

  const sliceColors = [
    "#143d29",
    "#1f5c3d",
    "#d97724",
    "#2c6e49",
    "#3a7d5c",
    "#c4651a",
  ];

  return (
    <div
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left: Animated Pie Wheel */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          <svg
            viewBox="0 0 280 280"
            className="w-full h-full drop-shadow-sm"
            role="img"
            aria-label="Why Sahelion Africa Group interactive pie chart"
          >
            {items.map((item, idx) => {
              const startAngle = idx * sliceAngle + 1.5;
              const endAngle = (idx + 1) * sliceAngle - 1.5;
              const isActive = idx === activeIndex;
              const midAngle = startAngle + (endAngle - startAngle) / 2;
              const shift = polarToCartesian(
                0,
                0,
                isActive && !prefersReducedMotion ? 7 : 0,
                midAngle
              );
              const labelPos = polarToCartesian(140, 140, 96, midAngle);

              return (
                <motion.g
                  key={item.id}
                  animate={
                    prefersReducedMotion
                      ? {}
                      : { x: shift.x, y: shift.y, scale: isActive ? 1.02 : 1 }
                  }
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  style={{ transformOrigin: "140px 140px" }}
                  className="cursor-pointer"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                >
                  <path
                    d={createSlicePath(140, 140, 128, 46, startAngle, endAngle)}
                    fill={sliceColors[idx % sliceColors.length]}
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
                    0{idx + 1}
                  </text>
                </motion.g>
              );
            })}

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
              0{activeIndex + 1}/0{count}
            </text>
            <text
              x="140"
              y="151"
              textAnchor="middle"
              fill="#4b5563"
              className="select-none font-display text-[9px] font-semibold uppercase tracking-wider"
            >
              Reasons
            </text>
          </svg>
        </div>

        {/* Compact Reason Pills */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                className={`rounded-sm px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-deep-green text-warm-ivory"
                    : "bg-white text-deep-green border border-deep-green/15 hover:bg-warm-ivory"
                }`}
              >
                0{idx + 1} {item.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Single Active Reason Spotlight */}
      <div className="lg:col-span-6">
        <motion.div
          key={activeItem.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="rounded-sm bg-white p-7 sm:p-9 border border-deep-green/12"
        >
          <span className="font-display text-xs font-bold uppercase tracking-widest text-warm-orange">
            Reason 0{activeIndex + 1} of 0{count}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-deep-green">
            {activeItem.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-charcoal/85">
            {activeItem.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Home() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title =
      "Sahelion Africa Group Ltd | Engineering Africa's Sustainable Future";
  }, []);

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: "easeOut" },
      };

  return (
    <div>
      {/* B. Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-green/85 via-deep-green/65 to-forest-green/40"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <motion.div {...heroMotionProps} className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-warm-orange mb-4">
              {COMPANY_INFO.brandStatement}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight text-white"
            >
              Powering Resilient Systems Across Africa
              <span className="block mt-2 text-warm-orange">
                Engineering Africa&apos;s Sustainable Future.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-xl leading-relaxed text-soft-sage max-w-2xl">
              We help institutions measure what works, why it works and turn
              data into defensible decisions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-sm bg-forest-green px-6 py-3.5 font-display text-sm sm:text-base font-semibold text-white border border-warm-ivory/25 transition-colors hover:bg-warm-orange hover:text-deep-green"
              >
                <span>Explore Our Services</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-sm bg-warm-ivory px-6 py-3.5 font-display text-sm sm:text-base font-semibold text-deep-green transition-colors hover:bg-soft-sage"
              >
                Partner With Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* C. Company Introduction + Visual */}
      <section
        aria-labelledby="intro-heading"
        className="bg-white py-16 sm:py-20 border-b border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who We Are"
                title={COMPANY_INFO.introHeading}
                description={COMPANY_INFO.introText}
              />
              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-semibold text-forest-green hover:text-deep-green"
                >
                  <span>Learn more about Sahelion Africa Group</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-sm border border-deep-green/12 bg-warm-ivory">
                <img
                  src={INTRO_IMAGE}
                  alt="Advisory team reviewing research findings together"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* D. Services Overview */}
      <section
        aria-labelledby="services-overview-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="What We Do"
              title="Six Integrated Service Areas"
              description="Standalone assignments or full organisation-wide MEL systems."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Sahelion Africa Group — Animated Pie Wheel + Field Visual */}
      <section
        aria-labelledby="why-sahelion-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our Differentiators"
              title="Why Sahelion Africa Group"
              description="Select a slice to preview each reason."
            />
            <img
              src={FIELD_IMAGE}
              alt="Fieldwork and data review session"
              className="h-28 w-full rounded-sm object-cover border border-deep-green/15 sm:w-64 shrink-0"
            />
          </div>

          <WhySahelionPieWheel
            items={WHY_SAHELION}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </section>

      {/* F. Experience Statistics */}
      <StatsSection />

      {/* F2. Trusted By Partner Logos */}
      <TrustedBySection />

      {/* G. Our Approach Preview — Visual Process Flow Chart */}
      <section
        aria-labelledby="approach-preview-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <SectionHeading
              eyebrow="Our Methodology"
              title="Five-Stage Delivery Flow"
              description="A structured path from learning questions to institutional ownership."
            />
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-forest-green hover:text-deep-green shrink-0"
            >
              <span>Full Methodology</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Visual Flow Chart Container */}
          <div className="rounded-sm border border-deep-green/12 bg-white p-6 sm:p-10">
            {/* Desktop Horizontal Connector Track */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-forest-green via-warm-orange to-deep-green"
              />

              <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-4">
                {APPROACH_STAGES.map((stage, idx) => {
                  const isLast = idx === APPROACH_STAGES.length - 1;
                  return (
                    <li
                      key={stage.step}
                      className="relative flex flex-col items-center text-center"
                    >
                      {/* Stage Node Badge */}
                      <div
                        className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white font-display text-sm font-extrabold shadow-sm ${
                          isLast
                            ? "bg-warm-orange text-deep-green"
                            : "bg-deep-green text-warm-ivory"
                        }`}
                      >
                        {stage.step}
                      </div>

                      {/* Stage Title & Micro-Copy */}
                      <div className="mt-4 max-w-[200px]">
                        <h3 className="font-display text-base sm:text-lg font-bold text-deep-green">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm leading-snug text-charcoal/80">
                          {stage.description}
                        </p>
                      </div>

                      {/* Mobile Vertical Flow Arrow between stages */}
                      {!isLast && (
                        <FiArrowDown
                          className="mt-4 h-5 w-5 text-warm-orange lg:hidden"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Outcome Bar at Bottom of Flow */}
            <div className="mt-8 pt-6 border-t border-deep-green/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-charcoal/80">
              <div className="inline-flex items-center gap-2 font-display font-semibold text-deep-green">
                <FiCheckCircle
                  className="h-4 w-4 text-forest-green shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Continuous Quality Assurance &amp; Ethical Oversight Across All 5
                  Stages
                </span>
              </div>
              <span className="font-display text-xs uppercase tracking-wider text-warm-orange font-bold">
                Decision-Ready Evidence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* H. Final CTA */}
      <CTASection />
    </div>
  );
}