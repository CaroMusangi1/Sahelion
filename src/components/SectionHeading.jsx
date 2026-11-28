import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center max-w-3xl" : "max-w-3xl text-left";

  return (
    <div className={alignmentClasses}>
      {eyebrow && (
        <p className="font-display text-xs font-bold tracking-[0.16em] uppercase text-warm-orange mb-3">
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-deep-green">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-charcoal/90">
          {description}
        </p>
      )}
    </div>
  );
}