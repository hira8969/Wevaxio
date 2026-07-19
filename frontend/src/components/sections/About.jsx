import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/lib/motion";

const chapters = [
  {
    n: "01",
    title: "Strategy",
    body: "We start by understanding your business, audience and goals — then translate them into a focused digital plan.",
  },
  {
    n: "02",
    title: "Identity",
    body: "Distinctive logos, brand systems and packaging that make you recognisable across every touchpoint.",
  },
  {
    n: "03",
    title: "Product",
    body: "Fast, secure websites and mobile applications engineered around real users and measurable outcomes.",
  },
  {
    n: "04",
    title: "Growth",
    body: "SEO, performance marketing, social media and content that turn attention into enquiries and revenue.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36"
      data-testid="about-section"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="sticky top-32"
            >
              <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
                — About Wevaxio
              </div>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter">
                Everything your brand needs,
                <br />
                <span className="italic font-serif-editorial text-gradient-brand">
                  under one roof.
                </span>
              </h2>
              <p className="mt-8 text-neutral-600 max-w-md leading-relaxed">
                Wevaxio helps businesses build strong digital identities through
                strategy, design, technology and marketing. From launching a
                website or mobile application to creating a complete brand
                identity and managing social media — we deliver end-to-end,
                always tailored to your goals.
              </p>

              <div className="mt-10 inline-flex items-center gap-4 rounded-2xl bg-neutral-950 text-white px-6 py-5">
                <span className="font-display font-semibold text-4xl leading-none text-gradient-brand">
                  1
                </span>
                <span className="text-sm leading-tight max-w-[220px]">
                  One agency. Multiple capabilities.
                  <br />
                  One consistent brand experience.
                </span>
              </div>
            </motion.div>
          </div>

          <motion.ol
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 space-y-4"
          >
            {chapters.map((c, i) => (
              <motion.li
                key={c.n}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group relative rounded-3xl border border-neutral-950/10 bg-white p-8 md:p-10 hover:border-[#FF5100]/60 transition-colors duration-500"
                data-testid={`about-chapter-${c.n}`}
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono-brand text-xs tracking-widest text-[#FF5100]">
                      {c.n}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
                        {c.title}
                      </h3>
                      <p className="mt-3 text-neutral-600 max-w-xl leading-relaxed">
                        {c.body}
                      </p>
                    </div>
                  </div>
                  <span className="hidden md:block font-serif-editorial italic text-5xl text-neutral-300 group-hover:text-gradient-brand group-hover:[background:linear-gradient(135deg,#FF5100,#FF2A2A)] group-hover:bg-clip-text group-hover:text-transparent transition-colors">
                    ×
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
