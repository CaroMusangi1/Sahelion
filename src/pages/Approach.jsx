import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiCheckCircle, FiShield, FiSliders } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import {
  COMPANY_INFO,
  APPROACH_DETAILED_STAGES,
  DATA_QUALITY_PILLARS,
  ETHICS_AND_INCLUSION,
} from "../data/company";

const APPROACH_HERO_IMAGE =
  "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

export default function Approach() {
  const prefersReducedMotion = useReducedMotion();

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
              A disciplined, participatory and ethical methodology that turns
              complex field evidence into decisions leaders can stand behind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Methodological Philosophy */}
      <section
        aria-labelledby="philosophy-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="How We Work"
                title="Global Technical Rigour, Grounded in African Reality"
              />
              <p className="text-base sm:text-lg leading-relaxed text-charcoal">
                Good evidence is only valuable when it is credible enough to
                withstand scrutiny and practical enough for decision-makers to
                use.
              </p>
              <p className="text-base leading-relaxed text-charcoal/90">
                At Sahelion Africa Group, we combine internationally recognised
                evaluation, econometric and data science standards with deep
                contextual knowledge of African institutions, communities and
                languages. 
              </p>
            </div>

            <div className="lg:col-span-5 rounded-sm bg-white p-6 sm:p-8 border border-deep-green/15 space-y-5">
              <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange">
                 Guiding Commitments
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FiCheckCircle
                    className="mt-1 h-5 w-5 text-forest-green shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-deep-green">
                      Decision-First Design
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/85">
                      Every indicator, survey question and analytical model is
                      mapped directly to a decision your team needs to make.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FiCheckCircle
                    className="mt-1 h-5 w-5 text-forest-green shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-deep-green">
                      Mixed-Methods Triangulation
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/85">
                      We pair quantitative precision with qualitative depth and
                      spatial intelligence to explain both what happened and why.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FiCheckCircle
                    className="mt-1 h-5 w-5 text-forest-green shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-deep-green">
                      Lasting Institutional Ownership
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/85">
                      We transfer tools, codebooks, dashboards and practical
                      training so internal teams sustain the system independently.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* C. Five-Stage Evidence-to-Action Process */}
      <section
        aria-labelledby="five-stage-heading"
        className="bg-white py-16 sm:py-20 border-y border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <SectionHeading
              eyebrow="End-to-End Methodology"
              title="Our Five-Stage Delivery Process"
              description="From initial scoping to stakeholder validation and capacity handover, every assignment moves through five transparent, quality-gated stages."
            />
          </div>

          <div className="space-y-6">
            {APPROACH_DETAILED_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="rounded-sm border border-deep-green/15 bg-warm-ivory p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                  {/* Stage Badge & Heading */}
                  <div className="lg:col-span-4 flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-deep-green font-display text-base font-extrabold text-warm-orange">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-deep-green">
                        {stage.title}
                      </h3>
                      <p className="mt-1 font-display text-xs sm:text-sm font-semibold text-forest-green">
                        {stage.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description & Concrete Deliverables */}
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-sm sm:text-base leading-relaxed text-charcoal/90">
                      {stage.description}
                    </p>
                    <div className="pt-3 border-t border-deep-green/10">
                      <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-2.5">
                        Key Stage Outputs
                      </p>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {stage.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-sm bg-white px-3.5 py-2.5 border border-deep-green/10 text-xs sm:text-sm text-charcoal"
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
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Data Quality Assurance (DQA) Framework */}
      <section
        aria-labelledby="dqa-heading"
        className="bg-soft-sage py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Audited Evidence"
              title="Data Quality Assurance Standards"
              description="Credible conclusions depend on clean, verifiable data. Every study follows a four-tier quality assurance protocol from instrument design to final sign-off."
            />
            <div className="inline-flex items-center gap-2 self-start rounded-sm bg-deep-green px-4 py-2 font-display text-xs font-bold tracking-wider uppercase text-white">
              <FiSliders className="h-4 w-4 text-warm-orange" aria-hidden="true" />
              <span>Zero-Compromise DQA</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {DATA_QUALITY_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-sm bg-white p-6 sm:p-8 border border-deep-green/12"
              >
                <span className="font-display text-xs font-bold text-warm-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-deep-green">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Ethics, Safeguarding & Inclusion */}
      <section
        aria-labelledby="ethics-inclusion-heading"
        className="bg-warm-ivory py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Safeguarding & Equity"
              title="Ethics, Privacy and Inclusion"
              description="We uphold strict ethical safeguards and inclusive measurement practices so every voice is respected and represented."
            />
            <div className="inline-flex items-center gap-2 self-start rounded-sm bg-forest-green px-4 py-2 font-display text-xs font-bold tracking-wider uppercase text-white">
              <FiShield className="h-4 w-4 text-warm-orange" aria-hidden="true" />
              <span>Participant Dignity First</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {ETHICS_AND_INCLUSION.map((item) => (
              <div
                key={item.title}
                className="rounded-sm bg-white p-6 sm:p-8 border border-deep-green/15"
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-deep-green">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Final CTA */}
      <CTASection
        heading="Ready to design a rigorous study or MEL framework?"
        supportingText="Let's discuss your evaluation questions, data needs and institutional goals."
        buttonLabel="Start a Conversation"
        buttonTo="/contact"
      />
    </div>
  );
}