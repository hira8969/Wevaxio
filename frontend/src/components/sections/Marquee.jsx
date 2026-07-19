import React from "react";
import { motion } from "framer-motion";

const words = [
  "Websites",
  "Mobile Apps",
  "Branding",
  "Packaging",
  "Social Media",
  "SEO",
  "Marketing",
  "UI / UX",
  "Copywriting",
  "E-commerce",
];

export default function Marquee() {
  const track = [...words, ...words];
  return (
    <section
      aria-label="Capabilities marquee"
      className="relative py-16 md:py-24 border-y border-neutral-950/10 overflow-hidden bg-neutral-50"
      data-testid="marquee-section"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="flex whitespace-nowrap will-change-transform marquee-track"
      >
        {track.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 px-10 font-display text-[9vw] md:text-[7vw] leading-none tracking-tighter"
          >
            <span className="text-neutral-950">{w}</span>
            <span className="text-gradient-brand italic font-serif-editorial">
              ×
            </span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
