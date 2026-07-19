import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { LogoWordmark } from "@/components/Logo";
import { BRAND, NAV_LINKS, whatsappUrl, telUrl } from "@/lib/wevaxio";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 inset-x-0 z-50 transition-[background,border,padding] duration-500 ${
          scrolled
            ? "glass border-b border-neutral-950/5 py-3"
            : "bg-transparent py-5"
        }`}
        data-testid="site-header"
      >
        <div className="container-wide flex items-center justify-between gap-8">
          <a
            href="#home"
            aria-label="Wevaxio home"
            data-testid="header-logo"
            className="relative z-10"
          >
            <LogoWordmark />
          </a>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 text-sm text-neutral-700 hover:text-neutral-950 transition-colors duration-300 rounded-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={telUrl}
              aria-label={`Call ${BRAND.phone}`}
              data-testid="header-phone-link"
              className="group flex items-center gap-2 text-sm text-neutral-800 hover:text-[#FF5100] transition-colors duration-300"
            >
              <span className="grid place-items-center h-9 w-9 rounded-full border border-neutral-950/10 group-hover:border-[#FF5100]/40 group-hover:bg-[#FF5100]/5 transition-colors duration-300">
                <Phone className="w-4 h-4" />
              </span>
              <span className="font-mono-brand text-[13px] tracking-tight hidden xl:inline">
                {BRAND.phoneDigits}
              </span>
            </a>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-whatsapp-btn"
              className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white pl-5 pr-2 py-2 text-sm font-medium shadow-[0_10px_30px_-8px_rgba(255,81,0,0.6)] hover:shadow-[0_20px_45px_-10px_rgba(255,81,0,0.7)] transition-shadow duration-300"
            >
              <span>Chat on WhatsApp</span>
              <span className="grid place-items-center h-7 w-7 rounded-full bg-white/20 group-hover:bg-white/30 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-whatsapp-btn"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand text-white px-4 py-2 text-xs font-medium"
            >
              WhatsApp
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              data-testid="menu-toggle-btn"
              className="grid place-items-center h-10 w-10 rounded-full border border-neutral-950/10 bg-white/60"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#FAFAF7] text-neutral-950 lg:hidden"
            data-testid="mobile-menu"
          >
            <div className="container-wide h-full pt-24 pb-12 flex flex-col justify-between">
              <nav className="flex flex-col" aria-label="Mobile">
                {NAV_LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                    className="font-display text-sm md:text-base font-medium py-2.5 border-b border-neutral-950/10 flex items-center justify-between group"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:text-[#FF5100] transition" />
                  </motion.a>
                ))}
              </nav>
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center rounded-full bg-gradient-brand text-white py-4 font-medium"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href={telUrl}
                  className="w-full text-center rounded-full border border-neutral-950/20 py-4 font-medium text-neutral-950"
                >
                  Call {BRAND.phoneDigits}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
