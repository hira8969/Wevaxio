import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown, Phone } from "lucide-react";
import { whatsappUrl, telUrl } from "@/lib/wevaxio";
import { lineReveal, EASE_OUT } from "@/lib/motion";
import { LogoWordmarkWhite } from "@/components/Logo";

const trustPoints = [
  { k: "01", label: "Creative & customised solutions" },
  { k: "02", label: "Modern technology & design" },
  { k: "03", label: "Timely delivery & dedicated support" },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative pt-32 md:pt-40 pb-20 overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background subtle brand blob */}
      <motion.div
        style={{ y: y2, rotate, scale }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[640px] w-[640px] rounded-full bg-gradient-to-br from-[#FF7A00] via-[#FF5100] to-[#FF2A2A] blur-[120px] opacity-30"
      />
      <motion.div
        style={{ y: y1 }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#FFB37A]/40 to-transparent blur-[100px]"
      />

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          {/* LEFT — Kinetic Headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE_OUT }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5100] animate-pulse" />
              <span className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-neutral-500">
                Digital & Creative Studio — Est. 2019 · Bhubaneswar
              </span>
            </motion.div>

            <h1
              className="font-display font-semibold leading-[0.88] tracking-tighter text-[13vw] md:text-[10vw] lg:text-[8.4vw]"
              data-testid="hero-headline"
            >
              {["Build.", "Brand.", "Grow."].map((word, i) => (
                <span key={word} className="mask-line block">
                  <motion.span
                    variants={lineReveal}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="block"
                  >
                    {i === 2 ? (
                      <>
                        <span>Gro</span>
                        <span className="text-gradient-brand italic font-serif-editorial">
                          w
                        </span>
                        <span>.</span>
                      </>
                    ) : (
                      word
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7, ease: EASE_OUT }}
              className="mt-10 max-w-xl text-base md:text-lg text-neutral-600 leading-relaxed"
            >
              Wevaxio is your all-in-one digital and creative partner for
              websites, mobile applications, branding, packaging, marketing and
              social media growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7, ease: EASE_OUT }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a
                href="#services"
                data-testid="hero-explore-services-btn"
                className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 text-white pl-6 pr-2 py-2.5 text-sm font-medium hover:bg-neutral-800 transition-colors duration-300"
              >
                Explore Our Services
                <span className="grid place-items-center h-8 w-8 rounded-full bg-white/15 group-hover:bg-white/25 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href={whatsappUrl(
                  "Hello Wevaxio, I would like to discuss a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-whatsapp-btn"
                className="group inline-flex items-center gap-2 rounded-full border border-neutral-950/15 pl-6 pr-2 py-2.5 text-sm font-medium hover:border-[#FF5100]/60 hover:text-[#FF5100] transition-colors duration-300"
              >
                Discuss on WhatsApp
                <span className="grid place-items-center h-8 w-8 rounded-full bg-neutral-950/[0.04] group-hover:bg-[#FF5100]/10 transition">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href={telUrl}
                data-testid="hero-call-btn"
                className="inline-flex items-center gap-2 pl-4 pr-4 py-2.5 text-sm font-medium text-neutral-700 hover:text-[#FF5100] transition-colors"
              >
                <Phone className="w-4 h-4" /> Call now
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.7 }}
              className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl"
            >
              {trustPoints.map((t) => (
                <li
                  key={t.k}
                  className="flex items-start gap-3 border-t border-neutral-950/10 pt-4"
                >
                  <span className="font-mono-brand text-[11px] tracking-widest text-[#FF5100]">
                    {t.k}
                  </span>
                  <span className="text-sm text-neutral-700 leading-snug">
                    {t.label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT — 3D-esque composition */}
          <div className="lg:col-span-5 relative min-h-[520px] hidden md:block">
            <HeroComposition />
          </div>
        </div>

        <motion.a
          href="#about"
          aria-label="Scroll to next section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mt-20 inline-flex items-center gap-2 font-mono-brand text-[11px] tracking-[0.2em] uppercase text-neutral-500 hover:text-neutral-950 transition-colors"
          data-testid="hero-scroll-hint"
        >
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          Scroll — the story begins
        </motion.a>
      </div>
    </section>
  );
}

function HeroComposition() {
  const LOGO = "/wevaxio-logo.png";
  return (
    <div className="relative w-full h-full">
      {/* Laptop / browser mock — full realistic website screenshot */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -6, rotate: -2 }}
        className="absolute top-4 left-2 w-[82%] rounded-2xl overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)] border border-neutral-950/10 bg-white"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-neutral-100 border-b border-neutral-950/5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-4 flex-1 h-6 rounded-md bg-white border border-neutral-950/5 flex items-center px-3">
            <span className="font-mono-brand text-[10px] tracking-widest text-neutral-500">
              wevaxio.com
            </span>
          </div>
        </div>
        {/* Website content — real orange gradient hero + product cards */}
        <div className="relative aspect-[16/10] bg-white">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 60% at 85% 20%, rgba(255,122,0,0.35) 0%, rgba(255,42,42,0.15) 40%, transparent 70%)",
            }}
          />
          <div className="relative h-full p-5 flex flex-col">
            <div className="flex items-center justify-between">
              <img
                src={LOGO}
                alt=""
                className="h-4 w-auto"
                draggable="false"
              />
              <div className="flex gap-3">
                <span className="text-[8px] text-neutral-500">Work</span>
                <span className="text-[8px] text-neutral-500">Services</span>
                <span className="text-[8px] text-neutral-500">About</span>
                <span className="text-[8px] font-medium px-2 py-0.5 rounded-full bg-gradient-brand text-white">
                  Contact
                </span>
              </div>
            </div>
            <div className="mt-6">
              <div className="font-mono-brand text-[8px] tracking-widest text-[#FF5100]">
                — DIGITAL & CREATIVE
              </div>
              <div className="font-display font-semibold text-2xl leading-[0.95] tracking-tighter mt-1">
                Design that
                <br />
                <span className="italic font-serif-editorial text-gradient-brand">
                  moves markets.
                </span>
              </div>
            </div>
            <div className="mt-auto grid grid-cols-3 gap-2">
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-[#FF7A00] to-[#FF2A2A]" />
              <div className="aspect-[4/3] rounded-md bg-neutral-950" />
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-[#FFE7D8] to-[#FFB08A]" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Phone mock — brand app UI */}
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: 10 }}
        animate={{ opacity: 1, y: 0, rotate: 10 }}
        transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -8, rotate: 8 }}
        className="absolute -right-4 top-40 w-[42%] aspect-[9/17] rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] border-[3px] border-neutral-950 bg-neutral-950"
      >
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-4 w-16 bg-neutral-950 rounded-full z-10" />
        <div className="absolute inset-0 rounded-[1.6rem] overflow-hidden bg-white">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[9px] font-mono-brand text-neutral-800">
            <span>9:41</span>
            <span>•••</span>
          </div>
          {/* App content */}
          <div className="px-3 pt-4 flex flex-col h-full">
            <div className="flex items-center justify-between">
              <img src={LOGO} alt="" className="h-3.5 w-auto" draggable="false" />
              <span className="h-6 w-6 rounded-full bg-neutral-100" />
            </div>
            <div className="mt-4">
              <div className="font-mono-brand text-[8px] tracking-widest text-[#FF5100]">
                YOUR PROJECT
              </div>
              <div className="font-display font-semibold text-lg leading-tight tracking-tight mt-1">
                Grow with{" "}
                <span className="italic font-serif-editorial text-gradient-brand">
                  us.
                </span>
              </div>
            </div>
            {/* Card carousel row */}
            <div className="mt-3 flex gap-2 overflow-hidden">
              <div className="h-16 w-24 shrink-0 rounded-lg bg-gradient-to-br from-[#FF7A00] to-[#FF2A2A]" />
              <div className="h-16 w-24 shrink-0 rounded-lg bg-neutral-950" />
              <div className="h-16 w-24 shrink-0 rounded-lg bg-gradient-to-br from-[#FFE7D8] to-[#FFB08A]" />
            </div>
            {/* Stat rows */}
            <div className="mt-3 space-y-1.5">
              {[
                { l: "Websites", v: "24" },
                { l: "Brand systems", v: "16" },
                { l: "Live campaigns", v: "9" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="flex items-center justify-between rounded-md bg-neutral-50 border border-neutral-950/5 px-2 py-1.5"
                >
                  <span className="text-[9px] text-neutral-600">{s.l}</span>
                  <span className="text-[10px] font-display font-semibold text-gradient-brand">
                    {s.v}
                  </span>
                </div>
              ))}
            </div>
            {/* Bottom CTA */}
            <div className="mt-auto mb-4 rounded-full bg-gradient-brand text-white text-[9px] font-medium py-2 text-center">
              Chat on WhatsApp
            </div>
          </div>
        </div>
      </motion.div>

      {/* Business card */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -14 }}
        animate={{ opacity: 1, y: 0, rotate: -14 }}
        transition={{ delay: 1.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -8, rotate: -12 }}
        className="absolute -left-6 bottom-4 w-[58%] aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
      >
        <div className="absolute inset-0 bg-gradient-brand" />
        <div className="absolute inset-0 noise-texture opacity-30" />
        <div className="relative h-full p-5 flex flex-col justify-between text-white">
          <img
            src={LOGO}
            alt=""
            className="h-6 w-auto"
            style={{ filter: "brightness(0) invert(1)" }}
            draggable="false"
          />
          <div>
            <div className="font-mono-brand text-[10px] tracking-widest opacity-90">
              BRAND STUDIO / BBSR
            </div>
            <div className="text-sm mt-1 opacity-95">
              build · brand · grow
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
