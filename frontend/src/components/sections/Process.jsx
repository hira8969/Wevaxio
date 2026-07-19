import React from "react";
import { motion } from "framer-motion";
import { Compass, Map, Palette, Cpu, Rocket } from "lucide-react";
import { fadeUp, staggerParent } from "@/lib/motion";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    body: "We understand your business, audience, goals and requirements — deeply.",
    icon: Compass,
  },
  {
    n: "02",
    title: "Plan",
    body: "We shape a project strategy, scope, timeline and execution roadmap.",
    icon: Map,
  },
  {
    n: "03",
    title: "Design",
    body: "We develop concepts, interfaces and creative directions for approval.",
    icon: Palette,
  },
  {
    n: "04",
    title: "Develop & Execute",
    body: "We build, optimise and implement the approved solution with craft.",
    icon: Cpu,
  },
  {
    n: "05",
    title: "Deliver & Support",
    body: "We test, launch and provide ongoing assistance whenever you need.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-24 md:py-36 bg-neutral-950 text-white overflow-hidden"
      data-testid="process-section"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-[#FF5100]/25 blur-[140px]"
      />

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-6">
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF7A00] mb-6">
              — How we work
            </div>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter">
              A five-step
              <br />
              <span className="italic font-serif-editorial text-gradient-brand">
                creative rhythm.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-white/60 leading-relaxed self-end">
            Every engagement runs through the same trusted rhythm — clear
            checkpoints, transparent communication, and no surprises.
          </p>
        </div>

        <motion.ol
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative space-y-4"
        >
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.n}
                variants={fadeUp}
                className="group relative grid grid-cols-12 gap-4 items-center py-8 border-t border-white/10 hover:border-[#FF5100]/50 transition-colors duration-500"
                data-testid={`process-step-${s.n}`}
              >
                <span className="col-span-2 md:col-span-1 font-mono-brand text-xs tracking-widest text-[#FF7A00]">
                  {s.n}
                </span>
                <span className="col-span-2 md:col-span-1">
                  <span className="grid place-items-center h-10 w-10 rounded-full border border-white/15 group-hover:bg-gradient-brand group-hover:border-transparent transition-colors duration-500">
                    <Icon className="w-4 h-4" />
                  </span>
                </span>
                <h3 className="col-span-8 md:col-span-4 font-display text-2xl md:text-4xl font-medium leading-tight">
                  {s.title}
                </h3>
                <p className="col-span-12 md:col-span-6 text-white/60 leading-relaxed">
                  {s.body}
                </p>
              </motion.li>
            );
          })}
          <div className="border-t border-white/10" />
        </motion.ol>
      </div>
    </section>
  );
}
