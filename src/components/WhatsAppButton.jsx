import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY_INFO } from "../data/company";

export default function WhatsAppButton() {
  const encodedText = encodeURIComponent(COMPANY_INFO.whatsappMessage);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sahelion Africa Group on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-forest-green px-4 py-3 text-white shadow-lg transition-all hover:bg-deep-green hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-orange"
    >
      <FaWhatsapp className="h-5 w-5 text-warm-orange shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline font-display text-xs font-semibold tracking-wide">
        WhatsApp Us
      </span>
    </a>
  );
}