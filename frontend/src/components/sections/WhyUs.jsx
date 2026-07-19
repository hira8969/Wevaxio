import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "@/lib/wevaxio";
import { fadeUp, staggerParent } from "@/lib/motion";

const REASONS = [
  "End-to-end digital & creative services",
  "Customised solutions, not generic templates",
  "Modern design and technology",
  "Transparent communication",
  "Timely project delivery",
  "Dedicated project support",
  "Scalable solutions for growing businesses",
  "Consistent brand identity across platforms",
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative py-24 md:py-36"
      data-testid="why-us-section"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
              — Why Wevaxio
            </div>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter">
              Why businesses{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                choose us.
              </span>
            </h2>
            <p className="mt-8 text-neutral-600 max-w-md leading-relaxed">
              We combine strategy, technology and craft to build brand experiences
              that feel considered, credible and unmistakably yours.
            </p>

            <a
              href={whatsappUrl(
                "Hello Wevaxio, I would like to know why we should work together."
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="whyus-whatsapp-btn"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white pl-6 pr-2 py-3 text-sm font-medium hover:bg-gradient-brand transition-colors duration-500"
            >
              Talk to a strategist
              <span className="grid place-items-center h-9 w-9 rounded-full bg-white/15 group-hover:bg-white/25 group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {REASONS.map((r, i) => (
              <motion.li
                key={r}
                variants={fadeUp}
                className="group relative rounded-2xl border border-neutral-950/10 bg-white p-5 pr-4 hover:border-[#FF5100]/50 hover:bg-neutral-50 transition-colors duration-500 flex items-start gap-4"
              >
                <span className="grid place-items-center h-8 w-8 rounded-full bg-gradient-brand text-white shrink-0">
                  <Check className="w-4 h-4" />
                </span>
                <div>
                  <span className="font-mono-brand text-[10px] tracking-widest text-neutral-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="font-display text-lg md:text-xl leading-tight mt-1">
                    {r}
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
