import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiLayers,
  FiUsers,
} from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";

const TEAM_HERO_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80";

const FOUNDER_PROFILE = {
  name: "Ambrose Wanjala",
  role: "Founder and Director | MEL and Impact Evaluation Specialist",
  bio: "MEL and applied-research professional with 8+ years designing and leading monitoring, evaluation and learning systems and teams across NGO youth-empowerment, livelihoods and humanitarian portfolios in Kenya and the wider region.",
  qualifications: [
    "MSc Monitoring and Evaluation",
    "BSc Statistics and Economics",
  ],
  furtherExpertise: [
    "Implementation research",
    "Environmental and Social Impact Assessment and Audit",
    "Sustainability analysis",
  ],
  skills: [
    "Strategic MEL leadership",
    "Theories of Change",
    "Baseline, midline and endline evaluations",
    "Impact evaluation",
    "OECD-DAC criteria",
    "Contribution analysis",
    "Data quality assurance",
    "Digital data collection",
    "MIS and Power BI",
    "PM4NGOs",
    "MEAL DPro",
  ],
};

const ASSOCIATE_SPECIALTIES = [
  {
    title: "Statisticians",
    focus: "Survey sampling, econometric modelling, and quantitative data analysis.",
  },
  {
    title: "Qualitative Research Specialists",
    focus: "Participatory inquiry, key informant interviews, focus groups, and thematic synthesis.",
  },
  {
    title: "Gender Specialists",
    focus: "Gender Equality and Social Inclusion (GESI) and disability-disaggregated assessments.",
  },
  {
    title: "Dashboard Developers",
    focus: "Interactive Power BI, MIS, and automated data visualisation pipelines.",
  },
  {
    title: "Field Supervisors",
    focus: "Enumerator training, mobile CAPI deployment, and daily field quality audits.",
  },
];

export default function Team() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = "Our Team | Sahelion Africa Group Ltd";
  }, []);

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  return (
    <div>
      {/* A. Hero */}
      <section
        aria-labelledby="team-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${TEAM_HERO_IMAGE})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-green/92 via-deep-green/80 to-forest-green/55"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <motion.div {...heroMotionProps} className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-warm-orange mb-3">
              EVIDENCE • INNOVATION • IMPACT
            </p>
            <h1
              id="team-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              People Behind the Evidence.
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Multidisciplinary expertise. Shared commitment to sustainable
              development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Leadership Profile */}
      <section
        aria-labelledby="leadership-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Leadership"
              title="Founder & Principal Practice Lead"
            />
          </div>

          <article className="rounded-sm border border-deep-green/15 bg-white p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Identity, Qualifications & Further Expertise */}
              <div className="lg:col-span-5 space-y-6 lg:border-r lg:border-deep-green/10 lg:pr-8">
                {/* Monogram Avatar (replace with imported founder portrait in src/assets/images/ when available) */}
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-deep-green font-display text-xl font-extrabold tracking-wider text-warm-orange"
                  >
                    AW
                  </div>
                  <div>
                    <h2
                      id="leadership-heading"
                      className="font-display text-2xl sm:text-3xl font-extrabold text-deep-green"
                    >
                      {FOUNDER_PROFILE.name}
                    </h2>
                    <p className="mt-1 font-display text-sm font-semibold text-forest-green">
                      {FOUNDER_PROFILE.role}
                    </p>
                  </div>
                </div>

                {/* Academic Qualifications */}
                <div className="pt-4 border-t border-deep-green/10">
                  <div className="flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-3">
                    <FiBookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Qualifications</span>
                  </div>
                  <ul className="space-y-2">
                    {FOUNDER_PROFILE.qualifications.map((qual) => (
                      <li
                        key={qual}
                        className="flex items-center gap-2.5 text-sm font-semibold text-deep-green"
                      >
                        <FiAward
                          className="h-4 w-4 text-forest-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Further Expertise */}
                <div className="pt-4 border-t border-deep-green/10">
                  <div className="flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-3">
                    <FiLayers className="h-4 w-4" aria-hidden="true" />
                    <span>Further Expertise</span>
                  </div>
                  <ul className="space-y-2">
                    {FOUNDER_PROFILE.furtherExpertise.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-charcoal/90"
                      >
                        <FiCheckCircle
                          className="mt-0.5 h-4 w-4 text-forest-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Biography & Core Technical Skills */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-2">
                    Profile
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed text-charcoal">
                    {FOUNDER_PROFILE.bio}
                  </p>
                </div>

                <div className="pt-6 border-t border-deep-green/10">
                  <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-4">
                    Core Technical & Methodological Skills
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {FOUNDER_PROFILE.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-deep-green/15 bg-soft-sage/70 px-3.5 py-2 font-display text-xs sm:text-sm font-semibold text-deep-green"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* C. Associate Network */}
      <section
        aria-labelledby="associates-heading"
        className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Flexible Technical Bench"
              title="Vetted Associate Network"
              description="Sahelion is supported by a vetted network of specialist associates mobilised to match each assignment's technical, linguistic and geographic requirements."
            />
            <div className="inline-flex items-center gap-2 self-start rounded-sm bg-deep-green px-4 py-2 font-display text-xs font-bold tracking-wider uppercase text-white">
              <FiUsers className="h-4 w-4 text-warm-orange" aria-hidden="true" />
              <span>Multidisciplinary Pool</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ASSOCIATE_SPECIALTIES.map((associate) => (
              <div
                key={associate.title}
                className="rounded-sm border border-deep-green/12 bg-white p-6"
              >
                <h3 className="font-display text-lg font-bold text-deep-green">
                  {associate.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/85">
                  {associate.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Final CTA */}
      <CTASection
        heading="Work directly with our leadership and specialist team"
        supportingText="Share your Terms of Reference or evaluation needs—we respond within two working days."
        buttonLabel="Contact Our Team"
        buttonTo="/contact"
      />
    </div>
  );
}