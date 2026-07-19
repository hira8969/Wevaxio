import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/lib/motion";

const TESTIMONIALS = [
  {
    quote:
      "The Wevaxio team rebuilt our brand from the ground up. New identity, new site, new energy — enquiries doubled in the first quarter.",
    name: "Rohit Sharma",
    role: "Founder, UrbanLyf",
  },
  {
    quote:
      "They didn’t just deliver creatives; they gave our social presence a distinct voice. Highly recommend for any growing D2C brand.",
    name: "Priya Mehta",
    role: "Marketing Head, Kanba",
  },
  {
    quote:
      "Timely, communicative and genuinely creative. Our packaging refresh landed us shelf-space in two new premium stores.",
    name: "Ankit Verma",
    role: "Co-founder, GoldenArt Studio",
  },
  {
    quote:
      "Their SEO and Ads team helped us go from invisible to page one for our key services. Real business impact.",
    name: "Neha Iyer",
    role: "Director, Meridian Legal",
  },
  {
    quote:
      "Wevaxio understood our clinic’s ethos immediately. The final website feels warm, professional and beautifully modern.",
    name: "Dr. Aditya Rao",
    role: "Owner, Vaidya Care",
  },
  {
    quote:
      "From logo to launch, they carried the vision end-to-end. A rare studio that treats every deliverable like their own brand.",
    name: "Sana Kapoor",
    role: "Founder, Rasa Ferment",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-36"
      data-testid="testimonials-section"
    >
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
              — What clients say
            </div>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter max-w-3xl">
              Trusted by{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                growing businesses.
              </span>
            </h2>
          </div>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="relative rounded-3xl bg-neutral-50 border border-neutral-950/10 p-8 flex flex-col justify-between min-h-[280px] hover:-translate-y-1 hover:border-[#FF5100]/40 transition-[transform,border-color] duration-500"
              data-testid={`testimonial-${i}`}
            >
              <span
                aria-hidden="true"
                className="font-serif-editorial italic text-7xl leading-none text-gradient-brand -mt-2"
              >
                “
              </span>
              <blockquote className="text-neutral-800 leading-relaxed text-[15px] -mt-4">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 pt-6 border-t border-neutral-950/10">
                <span className="grid place-items-center h-10 w-10 rounded-full bg-gradient-brand text-white font-display font-semibold">
                  {t.name[0]}
                </span>
                <div>
                  <div className="font-display font-medium">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
