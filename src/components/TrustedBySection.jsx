import React, { useState } from "react";
import SectionHeading from "./SectionHeading";

import govKenyaLogo from "../assets/images/partners/gov-kenya.jpeg";
import govUgandaLogo from "../assets/images/partners/gov-uganda.jpeg";
import govTanzaniaLogo from "../assets/images/partners/gov-tanzania.jpeg";
import viAgroforestryLogo from "../assets/images/partners/vi-agroforestry.jpeg";
import handInHandLogo from "../assets/images/partners/hand-in-hand.jpeg";
import actionAgainstHungerLogo from "../assets/images/partners/action-against-hunger.jpeg";
import sidaLogo from "../assets/images/partners/sida.jpeg";
import euLogo from "../assets/images/partners/eu.jpeg";
import fcdoLogo from "../assets/images/partners/fcdo.jpeg";
import ikeaFoundationLogo from "../assets/images/partners/ikea-foundation.jpeg";

export const TRUSTED_BY_PARTNERS = [
  {
    id: "gov-kenya",
    name: "Government of Kenya",
    logoSrc: govKenyaLogo,
  },
  {
    id: "gov-uganda",
    name: "Government of Uganda",
    logoSrc: govUgandaLogo,
  },
  {
    id: "gov-tanzania",
    name: "Government of Tanzania",
    logoSrc: govTanzaniaLogo,
  },
  {
    id: "vi-agroforestry",
    name: "Vi Agroforestry",
    logoSrc: viAgroforestryLogo,
  },
  {
    id: "hand-in-hand",
    name: "Hand in Hand Eastern Africa",
    logoSrc: handInHandLogo,
  },
  {
    id: "action-against-hunger",
    name: "Action Against Hunger",
    logoSrc: actionAgainstHungerLogo,
  },
  {
    id: "sida",
    name: "SIDA",
    logoSrc: sidaLogo,
  },
  {
    id: "eu",
    name: "EU – European Union",
    logoSrc: euLogo,
  },
  {
    id: "fcdo",
    name: "FCDO",
    logoSrc: fcdoLogo,
  },
  {
    id: "ikea-foundation",
    name: "IKEA Foundation",
    logoSrc: ikeaFoundationLogo,
  },
];

function PartnerLogoCard({ partner }) {
  const [hasError, setHasError] = useState(false);

  return (
    <li className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-sm border border-deep-green/12 bg-warm-ivory/60 px-4 py-4 text-center transition-colors hover:border-forest-green/40 hover:bg-white">
      {partner.logoSrc && !hasError ? (
        <>
          <img
            src={partner.logoSrc}
            alt={`${partner.name} logo`}
            loading="lazy"
            onError={() => setHasError(true)}
            className="max-h-12 w-auto object-contain"
          />
          <span className="font-display text-[11px] font-semibold leading-tight text-charcoal/80">
            {partner.name}
          </span>
        </>
      ) : (
        <span className="font-display text-xs sm:text-sm font-bold leading-snug text-deep-green">
          {partner.name}
        </span>
      )}
    </li>
  );
}

export default function TrustedBySection({
  partners = TRUSTED_BY_PARTNERS,
  className = "bg-white py-14 sm:py-16 border-t border-deep-green/10",
}) {
  return (
    <section aria-labelledby="our-partners-heading" className={className}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <SectionHeading
            id="our-partners-heading"
            eyebrow="Our Partners"
            description="Governments, development agencies, and foundations across our team's portfolio."
          />
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {partners.map((partner) => (
            <PartnerLogoCard key={partner.id} partner={partner} />
          ))}
        </ul>
      </div>
    </section>
  );
}