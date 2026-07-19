import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { BRAND, whatsappUrl, telUrl } from "@/lib/wevaxio";
import { fadeUp, staggerParent } from "@/lib/motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-36"
      data-testid="contact-section"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
              — Contact
            </div>
            <h2 className="font-display font-medium text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tighter">
              Let’s discuss
              <br />
              your{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                project.
              </span>
            </h2>
            <p className="mt-8 text-neutral-600 max-w-md leading-relaxed">
              We don’t use contact forms. Reach us directly — it’s the fastest,
              simplest way to start a conversation.
            </p>
          </div>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 space-y-3"
          >
            <motion.a
              variants={fadeUp}
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-btn"
              className="group relative flex items-center justify-between gap-6 rounded-3xl bg-neutral-950 text-white p-7 md:p-8 overflow-hidden"
            >
              <div className="flex items-center gap-5">
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-gradient-brand">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-mono-brand text-[10px] tracking-widest opacity-70">
                    WhatsApp — fastest
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-medium mt-1">
                    Chat with us
                  </div>
                  <div className="text-sm text-white/60 mt-1">
                    {BRAND.phone}
                  </div>
                </div>
              </div>
              <span className="grid place-items-center h-12 w-12 rounded-full bg-white/10 group-hover:bg-white group-hover:text-neutral-950 group-hover:rotate-45 transition-all duration-500">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </motion.a>

            <motion.a
              variants={fadeUp}
              href={telUrl}
              data-testid="contact-call-btn"
              className="group relative flex items-center justify-between gap-6 rounded-3xl border border-neutral-950/10 bg-white p-7 md:p-8 hover:border-[#FF5100]/50 transition-colors duration-500"
            >
              <div className="flex items-center gap-5">
                <span className="grid place-items-center h-14 w-14 rounded-2xl border border-neutral-950/10 group-hover:bg-gradient-brand group-hover:text-white group-hover:border-transparent transition-colors duration-500">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-mono-brand text-[10px] tracking-widest text-neutral-500">
                    Call directly
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-medium mt-1">
                    {BRAND.phoneDigits}
                  </div>
                  <div className="text-sm text-neutral-500 mt-1">
                    Mon–Sat · 10:00 – 18:00 IST
                  </div>
                </div>
              </div>
              <span className="grid place-items-center h-12 w-12 rounded-full border border-neutral-950/10 group-hover:bg-neutral-950 group-hover:text-white group-hover:rotate-45 transition-all duration-500">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </motion.a>

            <motion.div
              variants={fadeUp}
              className="rounded-3xl border border-neutral-950/10 bg-neutral-50 p-7 md:p-8"
              data-testid="contact-address"
            >
              <div className="flex items-center gap-5">
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-white border border-neutral-950/10">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-mono-brand text-[10px] tracking-widest text-neutral-500">
                    Studio
                  </div>
                  <div className="font-display text-xl md:text-2xl font-medium mt-1 leading-tight">
                    Plot No. A/69, Kharavela Nagar,
                    <br />
                    Unit 3, Bhubaneswar,
                    <br />
                    Odisha 751001
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
