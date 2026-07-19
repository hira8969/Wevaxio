import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { whatsappUrl, telUrl, BRAND } from "@/lib/wevaxio";

export default function CTABanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24"
      data-testid="cta-banner"
    >
      <div className="container-wide">
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-brand grain-overlay">
          <motion.div
            style={{ y }}
            aria-hidden="true"
            className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <motion.div
            style={{ y }}
            aria-hidden="true"
            className="absolute -left-20 bottom-0 font-display font-semibold text-[26vw] leading-none text-white/10 select-none"
          >
            ×
          </motion.div>

          <div className="relative p-8 md:p-16 lg:p-20 grid lg:grid-cols-12 gap-8 items-end text-white">
            <div className="lg:col-span-8">
              <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-white/70 mb-6">
                — Ready when you are
              </div>
              <h2 className="font-display font-medium text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tighter">
                Ready to build something{" "}
                <span className="italic font-serif-editorial">exceptional?</span>
              </h2>
              <p className="mt-6 max-w-xl text-white/85 leading-relaxed">
                Tell us about your business, idea or project. Our team will help
                you choose the right digital and creative solution.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="cta-whatsapp-btn"
                className="group inline-flex items-center justify-between gap-2 rounded-full bg-white text-neutral-950 pl-6 pr-2 py-3.5 text-sm font-medium hover:bg-neutral-950 hover:text-white transition-colors duration-500"
              >
                Chat on WhatsApp
                <span className="grid place-items-center h-9 w-9 rounded-full bg-neutral-950/10 group-hover:bg-white/10 group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href={telUrl}
                data-testid="cta-call-btn"
                className="group inline-flex items-center justify-between gap-2 rounded-full border border-white/40 text-white pl-6 pr-2 py-3.5 text-sm font-medium hover:bg-white hover:text-neutral-950 transition-colors duration-500"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Call {BRAND.phoneDigits}
                </span>
                <span className="grid place-items-center h-9 w-9 rounded-full bg-white/15 group-hover:bg-neutral-950/10 transition-colors duration-500">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
