import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import StatsSection from "../components/StatsSection";
import CTASection from "../components/CTASection";
import {
  COMPANY_INFO,
  WHY_SAHELION,
  APPROACH_STAGES,
} from "../data/company";
import { SERVICES } from "../data/services";

const HERO_IMAGE_PLACEHOLDER =
  "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1600&q=80";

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
        transition: { duration: 0.55, ease: "easeOut" },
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
          style={{ backgroundImage: `url(${HERO_IMAGE_PLACEHOLDER})` }}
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
              We help NGOs, foundations, donors and governments measure what is
              working, for whom and why, and turn their data into decisions they
              can defend.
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

      {/* C. Company Introduction */}
      <section
        aria-labelledby="intro-heading"
        className="bg-white py-16 sm:py-20 border-b border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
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
              description="Every service can be taken on its own or combined, from a single survey to an organisation-wide MEL system."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Sahelion Africa Group */}
      <section
        aria-labelledby="why-sahelion-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Our Differentiators"
              title="Why Sahelion Africa Group"
              description="Rigorous evidence, contextual depth and practical institutional transfer across Africa."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_SAHELION.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-sm bg-white p-6 sm:p-7 border border-deep-green/12"
              >
                <span className="font-display text-xs font-bold text-warm-orange">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-deep-green">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Experience Statistics */}
      <StatsSection />

      {/* G. Our Approach Preview */}
      <section
        aria-labelledby="approach-preview-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <SectionHeading
              eyebrow="Our Methodology"
              title="A Clear Path From Question to Decision"
              description="Evidence is only valuable when it changes a decision—built from scoping through validation."
            />
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-forest-green hover:text-deep-green shrink-0"
            >
              <span>Explore Our Approach</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {APPROACH_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="rounded-sm bg-white p-6 border border-deep-green/12 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-widest uppercase text-warm-orange">
                    Stage {stage.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-deep-green">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                    {stage.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* H. Final CTA */}
      <CTASection />
    </div>
  );
}