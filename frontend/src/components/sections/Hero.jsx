import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown, Phone } from "lucide-react";
import { whatsappUrl, telUrl } from "@/lib/wevaxio";
import { lineReveal, EASE_OUT } from "@/lib/motion";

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
  return (
    <div className="relative w-full h-full">
      {/* Base gradient card — Website mock */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -6, rotate: -4 }}
        className="absolute top-6 left-4 w-[78%] aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)]"
      >
        <div className="absolute inset-0 bg-neutral-950" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(120% 90% at 20% 10%, rgba(255,122,0,0.65) 0%, rgba(255,42,42,0.35) 40%, transparent 70%)",
          }}
        />
        <div className="relative p-6 h-full flex flex-col text-white">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="h-2 w-2 rounded-full bg-white/40" />
            <span className="ml-3 text-[10px] font-mono-brand tracking-widest opacity-70">
              wevaxio.com/case
            </span>
          </div>
          <div className="mt-auto">
            <div className="font-mono-brand text-[10px] tracking-widest opacity-70">
              WEB · MOBILE · BRAND
            </div>
            <div className="font-display font-medium text-3xl md:text-4xl leading-none mt-2">
              Digital <span className="text-gradient-brand">craft</span>
              <br />
              for modern brands.
            </div>
          </div>
        </div>
      </motion.div>

      {/* Phone mock */}
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: 8 }}
        animate={{ opacity: 1, y: 0, rotate: 8 }}
        transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -8, rotate: 6 }}
        className="absolute -right-2 top-32 w-[46%] aspect-[9/16] rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] border border-neutral-950/10 bg-white"
      >
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-20 bg-neutral-950 rounded-full z-10" />
        <div className="absolute inset-3 rounded-[1.6rem] bg-gradient-to-br from-[#FFF5EE] to-[#FFE7D8] p-4 flex flex-col">
          <div className="font-mono-brand text-[9px] tracking-widest text-[#FF5100]">
            APP · UI/UX
          </div>
          <div className="font-display font-medium text-xl leading-tight mt-1">
            Grow with <span className="text-gradient-brand italic font-serif-editorial">Wevaxio</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-white shadow-sm border border-neutral-950/5"
                style={{
                  background:
                    i % 2
                      ? "linear-gradient(135deg,#FF5100,#FF2A2A)"
                      : "linear-gradient(135deg,#fff,#FFE7D8)",
                }}
              />
            ))}
          </div>
          <div className="mt-auto space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-neutral-950/10" />
            <div className="h-1.5 w-1/2 rounded-full bg-neutral-950/10" />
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
          <div className="font-display font-semibold text-2xl">
            weva<span className="italic font-serif-editorial">x</span>io
          </div>
          <div>
            <div className="font-mono-brand text-[10px] tracking-widest opacity-80">
              BRAND STUDIO / BBSR
            </div>
            <div className="text-sm mt-1 opacity-90">
              build · brand · grow
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
