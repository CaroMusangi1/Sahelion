import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

export default function CTASection({
  heading = "Let's create meaningful impact together.",
  supportingText = "Have a programme to evaluate or a development challenge to address? Let's explore how we can work together.",
  buttonLabel = "Start a Conversation",
  buttonTo = "/contact",
}) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-soft-sage py-16 sm:py-20 border-t border-deep-green/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 rounded-sm bg-white p-8 sm:p-12 border border-deep-green/12">
          <div className="max-w-2xl">
            <h2
              id="final-cta-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-deep-green"
            >
              {heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-charcoal/90">
              {supportingText}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to={buttonTo}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-forest-green px-6 py-3.5 font-display text-sm sm:text-base font-semibold text-white transition-colors hover:bg-deep-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-green"
            >
              <span>{buttonLabel}</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}