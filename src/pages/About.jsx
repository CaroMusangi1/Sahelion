import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiMapPin, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import {
  COMPANY_INFO,
  PURPOSE_VISION_MISSION,
  WHERE_WE_WORK,
  CORE_VALUES,
} from "../data/company";
import africaMap from "../assets/images/africa-map.svg";

const ABOUT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1785679635369-1d4405448d1c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const FIELD_ACCENT_IMAGE =
  "https://media.istockphoto.com/id/2222066271/photo/mission-vision-values-business-strategy.webp?a=1&b=1&s=612x612&w=0&k=20&c=AI_CmeOyPlfp4UWLZ_1Q0F15ypeoH4x7Di5V1VImixA=";

const HEADQUARTERS_ADDRESS = "Race Course, Ngong Road - Nairobi, Kenya";

function CoreValuesDeck({ values, prefersReducedMotion }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = values[activeIndex] || values[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? values.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === values.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Value Selector Pills */}
      <div className="lg:col-span-5 flex flex-wrap gap-2.5">
        {values.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex items-center gap-2 rounded-sm px-3.5 py-2.5 font-display text-xs sm:text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-deep-green text-warm-ivory shadow-sm"
                  : "bg-white text-deep-green border border-deep-green/15 hover:border-forest-green"
              }`}
            >
              <span
                className={`text-xs font-bold ${
                  isSelected ? "text-warm-orange" : "text-warm-orange"
                }`}
              >
                0{idx + 1}
              </span>
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Right: Animated Spotlight Card */}
      <div className="lg:col-span-7">
        <div className="rounded-sm bg-white p-6 sm:p-9 border border-deep-green/15">
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
              Value 0{activeIndex + 1} of 0{values.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous core value"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-deep-green/20 text-deep-green hover:bg-warm-ivory transition-colors"
              >
                <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next core value"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-deep-green/20 text-deep-green hover:bg-warm-ivory transition-colors"
              >
                <FiChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-deep-green">
                {current.title}
              </h3>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-charcoal/85">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "About Us | Sahelion Africa Group Ltd";
  }, []);

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: "easeOut" },
      };

  const atAGlanceItems = [
    { label: "Registered name", value: COMPANY_INFO.name },
    { label: "Headquarters", value: HEADQUARTERS_ADDRESS },
    { label: "Founded", value: COMPANY_INFO.founded },
    { label: "Registered", value: COMPANY_INFO.registered },
    { label: "Organisation type", value: COMPANY_INFO.type },
  ];

  return (
    <div>
      {/* A. Hero */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${ABOUT_HERO_IMAGE})` }}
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
              id="about-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              About Sahelion Africa Group
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Evidence-driven advisory and research for sustainable growth across
              Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Who We Are & C. Company at a Glance */}
      <section
        aria-labelledby="who-we-are-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeading
                eyebrow="Identity & Mandate"
                title="Who We Are"
              />
              <p className="text-base sm:text-lg leading-relaxed text-charcoal">
                We help NGOs, foundations, donors, and governments measure what
                works and turn data into defensible decisions.
              </p>
              <p className="text-base leading-relaxed text-charcoal/90">
               We believe that Africa's greatest opportunities lie in unlocking the potential of its people, institutions, natural resources and emerging technologies. Our work is driven by rigorous evidence, practical solutions and an unwavering commitment to sustainable development.
              </p>

              <div className="pt-2">
                <img
                  src={FIELD_ACCENT_IMAGE}
                  alt="Sahelion advisory team collaborating on evidence and strategy"
                  className="h-70 w-full rounded-sm object-cover border border-deep-green/18"
                />
              </div>
            </div>

            {/* C. Company at a Glance */}
            <aside
              aria-labelledby="at-a-glance-heading"
              className="lg:col-span-5 rounded-sm bg-white p-6 sm:p-8 border border-deep-green/15"
            >
              <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange mb-2">
                Organisation Profile
              </p>
              <h2
                id="at-a-glance-heading"
                className="font-display text-xl sm:text-2xl font-bold text-deep-green mb-6"
              >
                Sahelion at a Glance
              </h2>
              <dl className="divide-y divide-deep-green/12">
                {atAGlanceItems.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-charcoal/75 shrink-0">
                      {item.label}
                    </dt>
                    <dd className="mt-1 sm:mt-0 text-sm font-medium text-deep-green sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* D. Purpose, Vision and Mission */}
      <section
        aria-labelledby="purpose-vision-mission-heading"
        className="bg-white py-16 sm:py-20 border-y border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Strategic Direction"
              title="Purpose, Vision and Mission"
            />
          </div>

          <div className="rounded-sm bg-warm-ivory p-6 sm:p-8 border border-deep-green/15 mb-6">
            <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
              {PURPOSE_VISION_MISSION.purpose.label}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-deep-green">
              {PURPOSE_VISION_MISSION.purpose.statement}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-charcoal/90 max-w-3xl">
              {PURPOSE_VISION_MISSION.purpose.detail}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-sm bg-soft-sage/65 p-6 sm:p-7 border border-deep-green/12">
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
                {PURPOSE_VISION_MISSION.vision.label}
              </span>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-deep-green">
                {PURPOSE_VISION_MISSION.vision.statement}
              </p>
            </div>

            <div className="rounded-sm bg-soft-sage/65 p-6 sm:p-7 border border-deep-green/12">
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
                {PURPOSE_VISION_MISSION.mission.label}
              </span>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-deep-green">
                {PURPOSE_VISION_MISSION.mission.statement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E. Where We Work (Geographic Footprint Unchanged) */}
      <section
        aria-labelledby="where-we-work-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-white p-6 sm:p-8 border border-deep-green/15">
            <SectionHeading
              eyebrow="Geographic Footprint"
              title="Where We Work"
            />
            <p className="mt-4 text-base leading-relaxed text-charcoal/90 max-w-3xl">
              {WHERE_WE_WORK.summary}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-6 rounded-sm bg-soft-sage/60 p-5 border border-deep-green/10">
              <div className="relative h-36 w-32 shrink-0">
                <img
                  src={africaMap}
                  alt="Geographic map of Africa showing regional footprint with headquarters in Nairobi, Kenya"
                  className="h-full w-full object-contain"
                />
                {/* Nairobi, Kenya HQ Marker */}
                <span
                  title={`Headquarters: ${HEADQUARTERS_ADDRESS}`}
                  className="absolute top-[52%] left-[72%] -translate-x-1/2 -translate-y-1/2 flex h-3.5 w-3.5 items-center justify-center"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warm-orange opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-warm-orange ring-2 ring-white" />
                </span>
              </div>

              <div className="flex-1">
                <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-2.5">
                  Regions Across Africa
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {WHERE_WE_WORK.regions.map((region) => (
                    <li
                      key={region}
                      className="flex items-center gap-2 text-sm font-semibold text-deep-green"
                    >
                      <FiMapPin
                        className="h-4 w-4 text-forest-green shrink-0"
                        aria-hidden="true"
                      />
                      <span>{region}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-charcoal/85 max-w-3xl">
              {WHERE_WE_WORK.ambition}
            </p>
          </div>
        </div>
      </section>

      {/* F. Core Values — Interactive Animated Deck */}
      <section
        aria-labelledby="core-values-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Core Values"
              description="Principles guiding how we work, measure and partner."
            />
          </div>

          <CoreValuesDeck
            values={CORE_VALUES}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </section>

      <CTASection />
    </div>
  );
}