import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBarChart2,
  FiCpu,
  FiGlobe,
  FiTrendingUp,
  FiHeart,
  FiLayers,
  FiArrowRight,
} from "react-icons/fi";

const SERVICE_ICONS = {
  merli: FiBarChart2,
  "research-ai": FiCpu,
  "climate-sustainability": FiGlobe,
  "economic-policy": FiTrendingUp,
  "health-education-social": FiHeart,
  "corporate-capacity": FiLayers,
};

export default function ServiceCard({ service }) {
  const IconComponent = SERVICE_ICONS[service.id] || FiBarChart2;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex flex-col justify-between rounded-sm border border-deep-green/12 bg-warm-ivory p-6 sm:p-7 transition-colors hover:border-forest-green/40 hover:bg-white"
    >
      <div>
        <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-soft-sage text-forest-green transition-colors group-hover:bg-forest-green group-hover:text-warm-ivory">
          <IconComponent className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-deep-green">
          {service.title}
        </h3>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/85">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-deep-green/10">
        <Link
          to={`/services#${service.slug}`}
          className="inline-flex items-center gap-2 font-display text-sm font-semibold text-forest-green transition-colors hover:text-deep-green"
        >
          <span>Learn More</span>
          <FiArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}