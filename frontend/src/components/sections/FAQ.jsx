import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { whatsappUrl } from "@/lib/wevaxio";

const FAQS = [
  {
    q: "What services does Wevaxio provide?",
    a: "We offer end-to-end digital and creative services — website and mobile app development, logo and brand identity, packaging design, SEO, digital marketing, social media creatives and management, UI/UX design, graphic design, copywriting and complete e-commerce solutions.",
  },
  {
    q: "How much does website development cost?",
    a: "Every website is scoped around your goals, features and content, so pricing varies. Share your requirements with us on WhatsApp and we’ll send an honest, itemised proposal within 24–48 hours.",
  },
  {
    q: "How long does it take to complete a website?",
    a: "A typical business website ships in 3–5 weeks; e-commerce or custom web apps take longer. We commit to a clear timeline before we begin — and we stick to it.",
  },
  {
    q: "Do you develop both Android and iOS applications?",
    a: "Yes. We build native Android and iOS apps as well as cross-platform apps (React Native / Flutter) depending on the best fit for your product and budget.",
  },
  {
    q: "Can you create a complete brand identity?",
    a: "Absolutely — logo, colour system, typography, guidelines, business cards, stationery and packaging. Everything you need to launch a coherent, credible brand.",
  },
  {
    q: "Do you provide monthly social media management?",
    a: "Yes. We handle strategy, content calendars, creatives, captions, hashtag research, scheduling, community engagement and monthly performance reports.",
  },
  {
    q: "Do you offer SEO and digital marketing services?",
    a: "Yes — technical, on-page, off-page and local SEO plus Google Ads, Meta Ads and lead-generation campaigns. Every engagement includes analytics and transparent monthly reporting.",
  },
  {
    q: "Can Wevaxio redesign an existing website or logo?",
    a: "Yes. Redesigns are one of our specialities — we preserve everything that’s working while fixing what isn’t, and we retain your existing SEO where possible.",
  },
  {
    q: "Do you work with clients outside Bhubaneswar?",
    a: "Yes. We work with clients across India and internationally over WhatsApp, video calls and shared project workspaces.",
  },
  {
    q: "How can I start a project with Wevaxio?",
    a: "Message us on WhatsApp with a short brief. We’ll respond within business hours, ask a few sharp questions and schedule a discovery call — usually within 24 hours.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-24 md:py-36 bg-neutral-50"
      data-testid="faq-section"
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="sticky top-32"
            >
              <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
                — Frequently asked
              </div>
              <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter">
                Answers before
                <br />
                you{" "}
                <span className="italic font-serif-editorial text-gradient-brand">
                  ask.
                </span>
              </h2>
              <p className="mt-8 text-neutral-600 max-w-md leading-relaxed">
                Still have questions? The fastest way to speak with us is on
                WhatsApp — we usually reply within a few minutes during working
                hours.
              </p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="faq-whatsapp-btn"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-950/15 px-5 py-3 text-sm font-medium hover:border-[#FF5100]/60 hover:text-[#FF5100] transition-colors duration-300"
              >
                Ask on WhatsApp →
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`q-${i}`}
                  className="border-b border-neutral-950/10"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left font-display text-lg md:text-2xl font-medium leading-tight py-6 hover:no-underline group hover:text-[#FF5100]">
                    <span className="flex items-baseline gap-4 md:gap-6">
                      <span className="font-mono-brand text-[11px] tracking-widest text-neutral-400 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{f.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-600 leading-relaxed pl-10 md:pl-14 pb-6 text-[15px]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
