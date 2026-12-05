import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
  FiSend,
  FiShield,
} from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";

const CONTACT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80";

const OFFICIAL_EMAIL = "info@sahelionafricagroup.org";
const OFFICIAL_PHONE_DISPLAY = "+254 725 254 947";
const OFFICIAL_PHONE_TEL = "+254725254947";
const OFFICIAL_WHATSAPP_NUMBER = "254725254947";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Sahelion Africa Group, I would like to discuss a potential engagement.";

function buildWhatsAppUrl(text = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    text
  )}`;
}

const INITIAL_FORM = {
  fullName: "",
  email: "",
  organization: "",
  inquiryType: "Monitoring, Evaluation, Research, Learning and Impact (MERLI)",
  message: "",
  consent: false,
};

const INQUIRY_TOPICS = [
  "Monitoring, Evaluation, Research, Learning and Impact (MERLI)",
  "Research, Data Analytics and Artificial Intelligence",
  "Climate Change, Environment and Sustainability",
  "Economic and Public Policy Advisory",
  "Health, Education and Social Development",
  "Corporate Advisory and Capacity Development",
];

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    document.title = "Contact Us | Sahelion Africa Group Ltd";
  }, []);

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!formData.consent) {
      setStatus({
        type: "error",
        message:
          "Please confirm data processing consent under the Kenya Data Protection Act before sending.",
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: `Email configuration is missing. Please contact us directly at ${OFFICIAL_EMAIL}.`,
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

        const orgLine = formData.organization.trim()
      ? `Organisation: ${formData.organization.trim()}\n\n`
      : "";

    const templateParams = {
      title: formData.inquiryType,
      from_name: formData.fullName.trim(),
      reply_to: formData.email.trim(),
      subject: formData.inquiryType,
      message: `${orgLine}${formData.message.trim()}`,
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
      });

      setStatus({
        type: "success",
        message:
          "Thank you. Your enquiry has been sent to our team. We reply within 24 hours.",
      });
      setFormData(INITIAL_FORM);
      document
        .getElementById("contact-form-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch {
      setStatus({
        type: "error",
        message: `We could not send your message right now. Please email ${OFFICIAL_EMAIL} or reach us on WhatsApp.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* A. Hero */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-deep-green text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${CONTACT_HERO_IMAGE})` }}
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
              id="contact-hero-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
            >
              Let&apos;s Work Together.
            </h1>
            <p className="mt-4 text-base sm:text-xl leading-relaxed text-soft-sage">
              Have a programme to evaluate? Share your terms of reference. We
              reply within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* B. Contact Channels & Form */}
      <section
        aria-labelledby="contact-form-heading"
        className="bg-warm-ivory py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Contact Info */}
            <aside className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Direct Channels"
                title="Reach Sahelion Africa Group"
              />

              <div className="rounded-sm border border-deep-green/15 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-soft-sage text-deep-green">
                    <FiMapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-deep-green">
                      Headquarters
                    </h2>
                    <p className="mt-1 text-sm text-charcoal/85">
                      Race Course,Ngong road -
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-soft-sage text-deep-green">
                    <FiMail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-deep-green">
                      Email
                    </h2>
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="mt-1 inline-block break-all text-sm font-semibold text-forest-green hover:text-deep-green underline underline-offset-4"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-soft-sage text-deep-green">
                    <FiPhone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-deep-green">
                      Telephone & WhatsApp
                    </h2>
                    <a
                      href={`tel:${OFFICIAL_PHONE_TEL}`}
                      className="mt-1 inline-block text-sm font-semibold text-forest-green hover:text-deep-green underline underline-offset-4"
                    >
                      {OFFICIAL_PHONE_DISPLAY}
                    </a>
                    <div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-warm-orange hover:text-deep-green"
                      >
                        <FiMessageCircle
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-deep-green/10">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-soft-sage text-deep-green">
                    <FiClock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-deep-green">
                      Response Time
                    </h2>
                    <p className="mt-1 text-sm text-charcoal/85">
                      We reply within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column: Inquiry Form / Confirmation Card */}
            <div
              id="contact-form-panel"
              className="lg:col-span-7 rounded-sm border border-deep-green/15 bg-white p-6 sm:p-10"
            >
              {status.type === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center sm:text-left space-y-5"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest-green/15 text-forest-green">
                    <FiCheckCircle className="h-8 w-8" aria-hidden="true" />
                  </div>

                  <div className="space-y-2">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-warm-orange">
                      Enquiry Received
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-deep-green">
                      Message Sent Successfully
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-charcoal/85">
                      {status.message}
                    </p>
                  </div>

                  <div className="rounded-sm border border-deep-green/10 bg-soft-sage/50 p-4 text-xs sm:text-sm text-charcoal/90">
                    Need immediate assistance? Call or WhatsApp us at{" "}
                    <a
                      href={`tel:${OFFICIAL_PHONE_TEL}`}
                      className="font-semibold text-deep-green underline underline-offset-4"
                    >
                      {OFFICIAL_PHONE_DISPLAY}
                    </a>
                    .
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setStatus({ type: "idle", message: "" })}
                      className="inline-flex items-center justify-center rounded-sm bg-deep-green px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition hover:bg-forest-green cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-deep-green/25 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-deep-green transition hover:border-forest-green hover:text-forest-green"
                    >
                      <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <h2
                    id="contact-form-heading"
                    className="font-display text-2xl font-bold text-deep-green"
                  >
                    Send an Enquiry
                  </h2>
                  <p className="mt-2 text-sm text-charcoal/80">
                    Tell us about your evaluation, research, or advisory needs.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block font-display text-xs font-bold uppercase tracking-wider text-deep-green"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="mt-2 w-full rounded-sm border border-deep-green/25 bg-warm-ivory/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest-green focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-display text-xs font-bold uppercase tracking-wider text-deep-green"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@organization.org"
                          className="mt-2 w-full rounded-sm border border-deep-green/25 bg-warm-ivory/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest-green focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="organization"
                          className="block font-display text-xs font-bold uppercase tracking-wider text-deep-green"
                        >
                          Organisation
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Institution, NGO, or agency"
                          className="mt-2 w-full rounded-sm border border-deep-green/25 bg-warm-ivory/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest-green focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block font-display text-xs font-bold uppercase tracking-wider text-deep-green"
                        >
                          Service of Interest
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className="mt-2 w-full rounded-sm border border-deep-green/25 bg-warm-ivory/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest-green focus:bg-white focus:outline-none"
                        >
                          {INQUIRY_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-display text-xs font-bold uppercase tracking-wider text-deep-green"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share terms of reference, project timeline, scope, or questions..."
                        className="mt-2 w-full rounded-sm border border-deep-green/25 bg-warm-ivory/40 px-4 py-2.5 text-sm text-charcoal focus:border-forest-green focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* Data Protection Consent */}
                    <div className="rounded-sm bg-soft-sage/60 p-4 border border-deep-green/10">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="mt-1 h-4 w-4 rounded-sm border-deep-green/40 text-forest-green focus:ring-forest-green"
                        />
                        <span className="text-xs leading-relaxed text-charcoal/90">
                          <FiShield
                            className="inline h-3.5 w-3.5 text-forest-green mr-1 align-text-bottom"
                            aria-hidden="true"
                          />
                          In line with the Kenya Data Protection Act, 2019, we
                          use the details you share only to respond to your
                          enquiry. We do not sell your data.
                        </span>
                      </label>
                    </div>

                    {status.type === "error" && (
                      <div
                        role="alert"
                        className="rounded-sm bg-warm-orange/15 border border-warm-orange/40 p-4 text-sm font-medium text-deep-green"
                      >
                        {status.message}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-warm-orange px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-deep-green disabled:opacity-60 cursor-pointer"
                    >
                      <FiSend className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting ? "Sending..." : "Send Enquiry"}
                      </span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* C. Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sahelion Africa Group on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-forest-green text-white shadow-lg transition hover:scale-105 hover:bg-deep-green focus:outline-none focus:ring-2 focus:ring-warm-orange"
      >
        <FiMessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}