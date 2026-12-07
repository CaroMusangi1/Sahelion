
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiAward, FiBookOpen } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";

const TEAM_HERO_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80";

const TEAM_LEADS = [
  {
    name: "Ambrose Wanjala",
    initials: "AW",
    role: "Director – Impact Evaluation and Learning",
    qualifications: [
      "MSc Monitoring and Evaluation – Africa Nazarene University",
      "BSc Statistics and Economics – Kisii University",
    ],
  },
    {
    name: "Georgina Wanza Kingola",
    initials: "GK",
    role: "Director – Strategy, People and Culture",
    qualifications: [
      "MSc Monitoring and Evaluation – Daystar University",
      "BSc Information Science – Kenya Methodist University",
    ],
  },{
    name: "Telence Ligina",
    initials: "TL",
    role: "Director – Field Services and Programs Coordination",
    qualifications: [
      "BSc Economics and Statistics – Kisii University",
    ],
  },
  {
    name: "Festus Malombe Mwinzi",
    initials: "FM",
    role: "Director – Research and Evidence",
    qualifications: [
      "PhD Candidate Research and Evaluation – Catholic University of East Africa",
      "Msc Applied Statistics - Jomo Kenyatta University of Agriculture and Technology",
      "BSc Economics and Statistics – Kisii University",
    ],
  },
  {
    name: "Ruth Wanjiku Mwangi",
    initials: "RM",
    role: "Director – Programmes",
    qualifications: [
      "BSc Economics and Statistics – University of Nairobi",
      "MSc Monitoring and Evaluation – Daystar University",
    ],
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

      {/* B. Team Leads */}
      <section
        aria-labelledby="leadership-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Our Leadership"
              title="Team Leads"
              description="Meet the professionals providing strategic direction, technical leadership and programme coordination at Sahelion Africa Group."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_LEADS.map((member) => (
              <article
                key={member.name}
                className="rounded-sm border border-deep-green/15 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-deep-green font-display text-xl font-extrabold tracking-wider text-warm-orange"
                  >
                    {member.initials}
                  </div>

                  <div>
                    <h2
                      className="font-display text-xl sm:text-2xl font-extrabold text-deep-green"
                    >
                      {member.name}
                    </h2>

                    <p className="mt-1 font-display text-sm font-semibold text-forest-green">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Academic Qualifications */}
                <div className="mt-7 pt-5 border-t border-deep-green/10">
                  <div className="flex items-center gap-2 font-display text-xs font-bold tracking-[0.14em] uppercase text-warm-orange mb-4">
                    <FiBookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Academic Qualifications</span>
                  </div>

                  <ul className="space-y-3">
                    {member.qualifications.map((qualification) => (
                      <li
                        key={qualification}
                        className="flex items-start gap-2.5 text-sm leading-relaxed font-semibold text-deep-green"
                      >
                        <FiAward
                          className="mt-0.5 h-4 w-4 text-forest-green shrink-0"
                          aria-hidden="true"
                        />
                        <span>{qualification}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. Final CTA */}
      <CTASection
        heading="Work directly with our leadership and specialist team"
        supportingText="Share your Terms of Reference or evaluation needs. We respond within 24 hours."
        buttonLabel="Contact Our Team"
        buttonTo="/contact"
      />
    </div>
  );
}
