import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiCheckCircle, FiMapPin } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import {
  COMPANY_INFO,
  PURPOSE_VISION_MISSION,
  WHO_WE_SERVE,
  WHERE_WE_WORK,
  CORE_VALUES,
} from "../data/company";
import africaMap from "../assets/images/africa-map.svg";

const ABOUT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1785679635369-1d4405448d1c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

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
    { label: "Headquarters", value: COMPANY_INFO.headquarters },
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
              Driving evidence-based transformation for sustainable development
              across Africa.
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="Identity & Mandate"
                title="Who We Are"
              />
              <p className="text-base sm:text-lg leading-relaxed text-charcoal">
                We help NGOs, foundations, donors and governments measure what is
                working, for whom and why, and turn their data into decisions
                they can defend.
              </p>
              <p className="text-base leading-relaxed text-charcoal/90">
                Sahelion Africa Group Ltd is a pan-African advisory, evaluation,
                research and impact consulting firm established in 2025 and
                officially registered on 11 May 2026 to accelerate sustainable
                development across Africa through evidence, innovation and
                strategic partnerships. Headquartered in Nairobi, Kenya.
              </p>
              <p className="text-base leading-relaxed text-charcoal/90">
                We believe that Africa&apos;s greatest opportunities lie in
                unlocking the potential of its people, institutions, natural
                resources and emerging technologies. Our work is driven by
                rigorous evidence, practical solutions and an unwavering
                commitment to sustainable development.
              </p>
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
          <div className="mb-12">
            <SectionHeading
              eyebrow="Strategic Direction"
              title="Purpose, Vision and Mission"
            />
          </div>

          <div className="rounded-sm bg-warm-ivory p-6 sm:p-10 border border-deep-green/15 mb-8">
            <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
              {PURPOSE_VISION_MISSION.purpose.label}
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-deep-green">
              {PURPOSE_VISION_MISSION.purpose.statement}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-charcoal/90 max-w-4xl">
              {PURPOSE_VISION_MISSION.purpose.detail}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-sm bg-soft-sage/65 p-6 sm:p-8 border border-deep-green/12">
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
                {PURPOSE_VISION_MISSION.vision.label}
              </span>
              <p className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-deep-green">
                {PURPOSE_VISION_MISSION.vision.statement}
              </p>
            </div>

            <div className="rounded-sm bg-soft-sage/65 p-6 sm:p-8 border border-deep-green/12">
              <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
                {PURPOSE_VISION_MISSION.mission.label}
              </span>
              <p className="mt-3 font-display text-lg sm:text-xl font-bold leading-snug text-deep-green">
                {PURPOSE_VISION_MISSION.mission.statement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E. Who We Serve & F. Where We Work */}
      <section
        aria-labelledby="who-we-serve-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* E. Who We Serve */}
            <div>
              <SectionHeading
                eyebrow="Partnerships & Clients"
                title="Who We Serve"
                description="We partner with institutions and communities across the development and policy ecosystem."
              />
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {WHO_WE_SERVE.map((partner) => (
                  <li
                    key={partner}
                    className="flex items-center gap-3 rounded-sm bg-white px-4 py-3.5 border border-deep-green/12"
                  >
                    <FiCheckCircle
                      className="h-4 w-4 text-forest-green shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm font-semibold text-deep-green">
                      {partner}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* F. Where We Work */}
            <div className="rounded-sm bg-white p-6 sm:p-8 border border-deep-green/15">
              <SectionHeading
                eyebrow="Geographic Footprint"
                title="Where We Work"
              />
              <p className="mt-4 text-base leading-relaxed text-charcoal/90">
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
    title="Headquarters: Nairobi, Kenya"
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

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                {WHERE_WE_WORK.ambition}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* G. Core Values */}
      <section
        aria-labelledby="core-values-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Core Values"
              description="Principles that shape how we design studies, engage participants, analyse evidence and transfer ownership."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, index) => (
              <div
                key={value.title}
                className="rounded-sm bg-white p-6 sm:p-7 border border-deep-green/12"
              >
                <span className="font-display text-xs font-bold text-warm-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-deep-green">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}