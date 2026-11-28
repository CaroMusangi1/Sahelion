import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import BrandLogo from "./BrandLogo";
import { NAV_LINKS, CONTACT_NAV_LINK } from "../data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-warm-ivory/95 backdrop-blur-sm border-b border-deep-green/15"
          : "bg-warm-ivory border-b border-deep-green/10"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-green"
        >
          <BrandLogo variant="light" />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex lg:items-center lg:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `font-display text-sm font-medium transition-colors ${
                  isActive
                    ? "text-forest-green font-semibold underline decoration-warm-orange decoration-2 underline-offset-8"
                    : "text-charcoal hover:text-forest-green"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to={CONTACT_NAV_LINK.path}
            className="rounded-sm bg-forest-green px-4 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-deep-green"
          >
            {CONTACT_NAV_LINK.label}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-sm p-2 text-deep-green hover:bg-soft-sage lg:hidden"
        >
          {menuOpen ? (
            <FiX className="h-6 w-6" aria-hidden="true" />
          ) : (
            <FiMenu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-deep-green/10 bg-warm-ivory px-4 py-5 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2 font-display text-base font-medium ${
                    isActive
                      ? "bg-soft-sage text-forest-green font-semibold"
                      : "text-charcoal hover:bg-soft-sage/60"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to={CONTACT_NAV_LINK.path}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex justify-center rounded-sm bg-forest-green px-4 py-3 font-display text-sm font-semibold text-white hover:bg-deep-green"
            >
              {CONTACT_NAV_LINK.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}