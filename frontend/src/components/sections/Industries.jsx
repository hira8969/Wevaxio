import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/lib/motion";

const INDUSTRIES = [
  "Startups",
  "Professional Services",
  "Legal & Financial",
  "Education",
  "Healthcare",
  "Real Estate",
  "Restaurants & Hospitality",
  "Retail & E-commerce",
  "Beauty & Wellness",
  "Manufacturing",
  "Technology",
  "Consumer Brands",
];

export default function Industries() {
  return (
    <section
      id="industries"
      aria-label="Industries we serve"
      className="relative py-20 md:py-28 bg-neutral-50 border-y border-neutral-950/5"
      data-testid="industries-section"
    >
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-4">
              — Industries we serve
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tighter leading-none">
              Brands we{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                love
              </span>{" "}
              to build.
            </h2>
          </div>
        </div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-wrap gap-2 md:gap-3"
        >
          {INDUSTRIES.map((i) => (
            <motion.li key={i} variants={fadeUp}>
              <span className="inline-block rounded-full bg-white border border-neutral-950/10 px-5 py-3 text-sm md:text-base font-display tracking-tight hover:border-[#FF5100]/60 hover:text-[#FF5100] transition-colors duration-300">
                {i}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
