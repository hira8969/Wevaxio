import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Sparkles,
  Package,
  Megaphone,
  Image as ImageIcon,
  Users,
  Search,
  LayoutPanelTop,
  PenTool,
  Type,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";
import { whatsappUrl } from "@/lib/wevaxio";
import { fadeUp, staggerParent } from "@/lib/motion";

const SERVICES = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Responsive, fast, secure and SEO-friendly websites for businesses, startups, professionals and e-commerce brands.",
    items: [
      "Business & corporate sites",
      "Landing pages",
      "E-commerce",
      "Redesign & maintenance",
      "Custom web apps",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Modern Android and iOS applications engineered for performance, usability and business growth.",
    items: [
      "Android & iOS",
      "Cross-platform",
      "UI/UX design",
      "Admin dashboards",
      "API integration",
    ],
  },
  {
    icon: Sparkles,
    title: "Logo & Brand Identity",
    desc: "Distinctive visual identities that make brands recognisable, credible and memorable.",
    items: [
      "Logo design",
      "Brand guidelines",
      "Colour & typography",
      "Business cards",
      "Stationery",
    ],
  },
  {
    icon: Package,
    title: "Packaging Design",
    desc: "Creative packaging that communicates product value and improves shelf appeal.",
    items: [
      "Product packaging",
      "Label & box design",
      "Pouch & bottle",
      "Food & cosmetic",
      "Print-ready files",
    ],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Performance-focused strategies to improve visibility, enquiries and customer acquisition.",
    items: [
      "SEO",
      "Google & Meta Ads",
      "Lead generation",
      "Content marketing",
      "Analytics",
    ],
  },
  {
    icon: ImageIcon,
    title: "Social Media Creatives",
    desc: "High-quality social media designs created to improve engagement and brand consistency.",
    items: [
      "Instagram posts",
      "Reels covers & stories",
      "Festival creatives",
      "Ad banners",
      "Promotional design",
    ],
  },
  {
    icon: Users,
    title: "Social Media Management",
    desc: "Complete planning, content creation, publishing and growth management for social accounts.",
    items: [
      "Content strategy",
      "Content calendar",
      "Captions & hashtags",
      "Scheduling",
      "Engagement & reports",
    ],
  },
  {
    icon: Search,
    title: "Search Engine Optimisation",
    desc: "SEO services designed to improve search visibility and attract relevant organic traffic.",
    items: [
      "Technical & on-page",
      "Off-page & local",
      "Keyword research",
      "Competitor analysis",
      "Monthly reporting",
    ],
  },
  {
    icon: LayoutPanelTop,
    title: "UI / UX Design",
    desc: "User-friendly and visually refined interfaces for websites, applications and digital products.",
    items: [
      "Research & wireframes",
      "Interaction design",
      "Design systems",
      "Prototyping",
      "Usability testing",
    ],
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    desc: "Professional design support for brochures, banners, presentations, advertisements, catalogues and marketing materials.",
    items: [
      "Brochures & flyers",
      "Presentations",
      "Advertisements",
      "Catalogues",
      "Marketing collateral",
    ],
  },
  {
    icon: Type,
    title: "Content & Copywriting",
    desc: "Website copy, advertising copy, social media captions, blogs, product descriptions and brand messaging.",
    items: [
      "Website copy",
      "Ad copy",
      "Blogs & SEO content",
      "Product descriptions",
      "Brand messaging",
    ],
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    desc: "Complete online-store development, product setup, payment integration, inventory features and ongoing support.",
    items: [
      "Store development",
      "Product setup",
      "Payment integration",
      "Inventory features",
      "Ongoing support",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-36 bg-neutral-50"
      data-testid="services-section"
    >
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
              — What we do
            </div>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter">
              Twelve capabilities.
              <br />
              One{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                obsessive
              </span>{" "}
              team.
            </h2>
          </div>
          <p className="max-w-sm text-neutral-600 leading-relaxed">
            Every service card opens WhatsApp with a message pre-filled for your
            enquiry. No forms. No delays. Just a direct line to our team.
          </p>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} s={s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ s, index }) {
  const Icon = s.icon;
  const msg = `Hello Wevaxio, I am interested in ${s.title} services. Please share more details.`;
  return (
    <motion.a
      variants={fadeUp}
      href={whatsappUrl(msg)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`service-card-${s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      className="group relative rounded-3xl bg-white border border-neutral-950/10 p-7 hover:border-[#FF5100]/60 hover:-translate-y-1 transition-[transform,border-color] duration-500 overflow-hidden"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="relative">
          <span className="grid place-items-center h-12 w-12 rounded-2xl bg-neutral-950 text-white group-hover:bg-gradient-brand transition-colors duration-500">
            <Icon className="w-5 h-5" />
          </span>
        </div>
        <span className="font-mono-brand text-[10px] tracking-widest text-neutral-400">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="font-display text-2xl md:text-[26px] font-medium leading-tight tracking-tight">
        {s.title}
      </h3>
      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{s.desc}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {s.items.slice(0, 4).map((it) => (
          <li
            key={it}
            className="text-[11px] rounded-full border border-neutral-950/10 px-2.5 py-1 text-neutral-600"
          >
            {it}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between border-t border-neutral-950/5 pt-5">
        <span className="text-xs font-medium text-neutral-500 group-hover:text-[#FF5100] transition-colors">
          Discuss on WhatsApp
        </span>
        <span className="grid place-items-center h-9 w-9 rounded-full border border-neutral-950/10 group-hover:bg-gradient-brand group-hover:border-transparent group-hover:text-white transition-all duration-500">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </div>
    </motion.a>
  );
}
