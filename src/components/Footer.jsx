import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS, CONTACT_NAV_LINK } from "../data/navigation";
import { SERVICES } from "../data/services";
import { COMPANY_INFO } from "../data/company";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-green text-warm-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <BrandLogo variant="dark" />
            <p className="font-display text-sm font-semibold text-warm-orange">
              {COMPANY_INFO.slogan}
            </p>
            <p className="text-sm leading-relaxed text-soft-sage/90">
              {COMPANY_INFO.introText}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-soft-sage/90">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={CONTACT_NAV_LINK.path}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {CONTACT_NAV_LINK.label}
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-soft-sage/90">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-white mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-soft-sage/90">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>{COMPANY_INFO.headquarters}</li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-warm-ivory/15" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-soft-sage/85">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase text-warm-orange font-display font-semibold">
            {COMPANY_INFO.brandStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}