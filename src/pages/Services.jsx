// src/pages/Services.jsx
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import { COMPANY_INFO } from "../data/company";
import { SERVICES, ENGAGEMENT_MODELS } from "../data/services";

const SERVICES_HERO_IMAGE =
  "https://images.unsplash.com/photo-1781246435700-afec19012b45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

export default function Services() {
  const prefersReducedMotion = useReducedMotion();
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "Our Services | Sahelion Africa Group Ltd";
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetId = hash.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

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
        aria-labelledby="services-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{ backgroundImage: `url(${SERVICES_HERO_IMAGE})` }}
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
              id="services-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              Our Services
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Six integrated advisory, evaluation, research and capacity
              development pillars—available individually or combined into
              end-to-end support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Quick Jump Pillar Index */}
      <nav
        aria-label="Service Pillars Navigation"
        className="bg-white border-b border-deep-green/12"
      >
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-charcoal/70 mb-3">
            Click to Jump  Service Area
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SERVICES.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-sm border border-deep-green/15 bg-warm-ivory px-3.5 py-2 font-display text-xs sm:text-sm font-semibold text-deep-green transition-colors hover:border-forest-green hover:bg-soft-sage"
              >
                <span className="text-warm-orange">0{idx + 1}</span>
                <span>{service.title.split("(")[0].trim()}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* C. Six Detailed Service Pillars with Relatable Photographs */}
      <section
        aria-labelledby="service-pillars-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Comprehensive Technical & Advisory Solutions"
              description="Every assignment is tailored to your institutional context, combining rigorous methods with practical outputs your teams can use immediately."
            />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {SERVICES.map((service, index) => {
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className="scroll-mt-24 overflow-hidden rounded-sm border border-deep-green/15 bg-white shadow-xs"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Relatable Image Column */}
                    <div
                      className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-deep-green ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-deep-green/60 via-transparent to-transparent"
                      />
                      <span className="absolute top-4 left-4 rounded-sm bg-deep-green/90 px-3 py-1 font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange">
                        Pillar 0{index + 1}
                      </span>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-snug text-deep-green">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-charcoal/90">
                          {service.summary}
                        </p>

                        <div className="mt-6">
                          <h3 className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-3.5">
                            Key Offerings &amp; Deliverables
                          </h3>
                          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {service.subServices.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal"
                              >
                                <FiCheck
                                  className="mt-1 h-4 w-4 text-forest-green shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8 pt-5 border-t border-deep-green/10 flex flex-wrap items-center justify-between gap-4">
                        
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 font-display text-sm font-semibold text-forest-green transition-colors hover:text-deep-green"
                        >
                          <span>Request a Proposal</span>
                          <FiArrowRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Flexible Engagement Models */}
      <section
        aria-labelledby="engagement-models-heading"
        className="bg-white py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="How We Engage"
              title="Flexible Partnership & Engagement Models"
              description="Whether you need an independent evaluation, a bespoke analytical platform or ongoing advisory support, we structure engagements around your timeline and governance needs."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <div
                key={model.id}
                className="rounded-sm bg-warm-ivory p-6 sm:p-8 border border-deep-green/12"
              >
                <span className="font-display text-xs font-bold text-warm-orange">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-deep-green">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Final CTA */}
      <CTASection
        heading="Need tailored advisory or evaluation support?"
        supportingText="Share your terms of reference or programme objectives, and our multidisciplinary team will design a clear, practical scope."
        buttonLabel="Discuss Your Assignment"
        buttonTo="/contact"
      />
    </div>
  );
}