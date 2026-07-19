import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "@/lib/wevaxio";

const CATS = [
  "All",
  "Websites",
  "Mobile Apps",
  "Branding",
  "Packaging",
  "Social Media",
  "Marketing",
];

// Abstract gradient-based placeholder projects with fictional brand names
// Curated Unsplash imagery per category — used as the hero of each portfolio card.
const PROJECTS = [
  {
    title: "Kavya & Co.",
    cat: "Branding",
    tag: "Identity System",
    desc: "A modern jewellery house — logo, packaging, print collateral.",
    grad: "linear-gradient(135deg,#FF7A00 0%,#FF2A2A 55%,#8B0000 100%)",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-6",
  },
  {
    title: "Nirvaana",
    cat: "Websites",
    tag: "Corporate Website",
    desc: "Wellness brand website with editorial motion.",
    grad: "linear-gradient(135deg,#0A0A0A 0%,#2b2b2b 100%)",
    accent: "#FF5100",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-6",
  },
  {
    title: "Tarun Motors",
    cat: "Marketing",
    tag: "Performance Ads",
    desc: "Local dealership — Google & Meta lead generation.",
    grad: "linear-gradient(135deg,#FFE7D8 0%,#FFB08A 100%)",
    accent: "#0A0A0A",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-4",
  },
  {
    title: "Rasa Ferment",
    cat: "Packaging",
    tag: "Product Line",
    desc: "Craft kombucha — bottle labels & shipper design.",
    grad: "linear-gradient(135deg,#FAFAF7 0%,#EDE7DA 100%)",
    accent: "#FF5100",
    img: "https://images.unsplash.com/photo-1553034545-32d4cd2168f1?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-4",
  },
  {
    title: "Prayog Learn",
    cat: "Mobile Apps",
    tag: "iOS & Android",
    desc: "EdTech app — student dashboards & live sessions.",
    grad: "linear-gradient(135deg,#FF5100 0%,#FF2A2A 100%)",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-4",
  },
  {
    title: "Utsav Studio",
    cat: "Social Media",
    tag: "Content Kit",
    desc: "Monthly creatives, reels covers and festival campaigns.",
    grad: "linear-gradient(135deg,#111 0%,#3a1a05 100%)",
    accent: "#FFB37A",
    shape: "type",
    span: "md:col-span-6",
  },
  {
    title: "Odiya Bites",
    cat: "Packaging",
    tag: "Food Range",
    desc: "Regional snacks — packaging that celebrates Odisha.",
    grad: "linear-gradient(135deg,#FFB37A 0%,#FF5100 100%)",
    img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-6",
  },
  {
    title: "Meridian Legal",
    cat: "Websites",
    tag: "Professional Site",
    desc: "Law firm website with editorial serif system.",
    grad: "linear-gradient(135deg,#F3F1EA 0%,#DAD3C2 100%)",
    accent: "#0A0A0A",
    img: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-4",
  },
  {
    title: "Voltron Fit",
    cat: "Mobile Apps",
    tag: "Fitness App",
    desc: "Workout tracker with coach-led programmes.",
    grad: "linear-gradient(135deg,#0A0A0A 0%,#1e0503 100%)",
    accent: "#FF5100",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-4",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === active)),
    [active]
  );

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-36"
      data-testid="portfolio-section"
    >
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-10">
          <div>
            <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
              — Selected work
            </div>
            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tighter max-w-3xl">
              A studio-quality reel,
              <br />
              <span className="italic font-serif-editorial text-gradient-brand">
                built to convert.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-neutral-600 leading-relaxed">
            A curated glimpse of the work we love. Cases are illustrative until
            live client links are shared.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              data-testid={`portfolio-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
              className={`text-sm px-4 py-2 rounded-full border transition-colors duration-300 ${
                active === c
                  ? "bg-neutral-950 text-white border-neutral-950"
                  : "bg-transparent text-neutral-700 border-neutral-950/15 hover:border-neutral-950/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={`${active}-${p.title}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className={`group relative col-span-1 ${p.span || "md:col-span-4"} rounded-3xl overflow-hidden border border-neutral-950/10 bg-white flex flex-col`}
                data-testid={`portfolio-card-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4 / 3" }}>
                  <ProjectVisual project={p} />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between text-white">
                    <div>
                      <span className="font-mono-brand text-[10px] tracking-widest opacity-80">
                        {p.cat}
                      </span>
                      <h3 className="font-display font-medium text-2xl md:text-3xl mt-1 leading-tight">
                        {p.title}
                      </h3>
                    </div>
                    <a
                      href={whatsappUrl(
                        `Hello Wevaxio, I would like to see more about the ${p.title} project.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${p.title} project`}
                      className="grid place-items-center h-11 w-11 rounded-full bg-white text-neutral-950 hover:bg-gradient-brand hover:text-white transition-colors duration-500"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="flex items-center justify-between p-5">
                  <p className="text-sm text-neutral-600">{p.desc}</p>
                  <span className="hidden md:inline font-mono-brand text-[10px] tracking-widest text-neutral-400 shrink-0 ml-4">
                    {p.tag}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-3xl bg-neutral-950 text-white p-8 md:p-10">
          <div className="max-w-xl">
            <div className="font-mono-brand text-[10px] tracking-widest text-[#FF7A00] mb-2">
              — Have an idea?
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-medium leading-tight">
              Have a project in mind?{" "}
              <span className="italic font-serif-editorial text-gradient-brand">
                Let’s create something remarkable.
              </span>
            </h3>
          </div>
          <a
            href={whatsappUrl(
              "Hello Wevaxio, I have a project in mind. Let’s discuss it."
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="portfolio-whatsapp-cta"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white pl-6 pr-2 py-3 text-sm font-medium"
          >
            Start on WhatsApp
            <span className="grid place-items-center h-9 w-9 rounded-full bg-white/20 group-hover:rotate-45 transition-transform duration-500">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ project }) {
  const { grad, accent = "#FFF", shape, title, img } = project;
  return (
    <div
      className="absolute inset-0 grain-overlay"
      style={{ background: grad }}
    >
      {/* Real photograph — used when a project has an `img` URL */}
      {img && (
        <>
          <img
            src={img}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            draggable="false"
          />
          {/* Slight brand tint so photos feel consistent with the palette */}
          <div
            className="absolute inset-0 mix-blend-multiply opacity-20"
            style={{ background: grad }}
          />
        </>
      )}
      {shape === "circle" && (
        <div
          className="absolute -right-10 -top-10 h-64 w-64 rounded-full"
          style={{ background: `${accent}22`, mixBlendMode: "screen" }}
        />
      )}
      {shape === "arch" && (
        <div className="absolute inset-x-8 top-8 bottom-24 rounded-t-full bg-white/5 border border-white/10" />
      )}
      {shape === "grid" && (
        <div className="absolute inset-6 grid grid-cols-4 grid-rows-3 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="rounded-md"
              style={{
                background: `rgba(10,10,10,${i % 2 ? 0.08 : 0.16})`,
              }}
            />
          ))}
        </div>
      )}
      {shape === "stripes" && (
        <div className="absolute inset-0 opacity-70">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute left-0 right-0 h-3"
              style={{
                top: `${18 + i * 12}%`,
                background: `${accent}${i % 2 ? "20" : "40"}`,
              }}
            />
          ))}
        </div>
      )}
      {shape === "wave" && (
        <svg
          className="absolute inset-0 w-full h-full opacity-90"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
        >
          <path
            d="M0,180 C80,120 160,240 240,170 C320,110 360,220 400,180 L400,300 L0,300 Z"
            fill="rgba(255,255,255,0.15)"
          />
          <path
            d="M0,220 C90,160 170,260 250,210 C330,160 370,240 400,220 L400,300 L0,300 Z"
            fill="rgba(255,255,255,0.22)"
          />
        </svg>
      )}
      {shape === "type" && (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <span
            className="font-display font-semibold tracking-tighter"
            style={{
              color: `${accent}`,
              fontSize: "9rem",
              lineHeight: 1,
              opacity: 0.9,
              transform: "translateY(-4%)",
            }}
          >
            {title.split(" ")[0].slice(0, 6)}
          </span>
        </div>
      )}
      {shape === "columns" && (
        <div className="absolute inset-8 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-lg"
              style={{
                background: i === 1 ? `${accent}` : "rgba(10,10,10,0.08)",
                opacity: i === 1 ? 0.9 : 1,
              }}
            />
          ))}
        </div>
      )}
      {shape === "orbit" && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative h-56 w-56">
            <div
              className="absolute inset-0 rounded-full border"
              style={{ borderColor: `${accent}55` }}
            />
            <div
              className="absolute inset-6 rounded-full border"
              style={{ borderColor: `${accent}88` }}
            />
            <div
              className="absolute inset-14 rounded-full"
              style={{ background: `${accent}` }}
            />
          </div>
        </div>
      )}
      {/* Bottom gradient scrim for text */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
    </div>
  );
}
