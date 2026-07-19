import React from "react";
import { Link } from "react-router-dom";
import {
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
} from "lucide-react";
import { BRAND, whatsappUrl, telUrl, NAV_LINKS } from "@/lib/wevaxio";
import { LogoMark } from "@/components/Logo";

const SERVICES_LINKS = [
  "Website Development",
  "Mobile App Development",
  "Logo & Brand Identity",
  "Packaging Design",
  "Digital Marketing",
  "Social Media Management",
  "Search Engine Optimisation",
  "UI / UX Design",
];

export default function Footer() {
  return (
    <footer
      className="relative bg-neutral-950 text-white overflow-hidden"
      data-testid="site-footer"
    >
      <div className="container-wide pt-24 pb-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <LogoMark size={38} />
              <span className="font-display font-semibold text-3xl tracking-tight">
                weva
                <span className="text-gradient-brand">x</span>
                io
              </span>
            </div>
            <p className="mt-6 text-white/60 leading-relaxed max-w-sm">
              A digital and creative studio based in Bhubaneswar, helping brands
              build, brand and grow — since {BRAND.established}.
            </p>

            <div className="mt-8 flex items-center gap-3">
              {[Instagram, Facebook, Linkedin, Twitter, Youtube].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social profile placeholder"
                  className="grid place-items-center h-10 w-10 rounded-full border border-white/10 hover:border-[#FF5100]/60 hover:text-[#FF5100] transition-colors duration-300"
                  data-testid={`footer-social-${i}`}
                >
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono-brand text-[10px] tracking-widest text-white/50 mb-5">
              QUICK LINKS
            </div>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono-brand text-[10px] tracking-widest text-white/50 mb-5">
              SERVICES
            </div>
            <ul className="space-y-3">
              {SERVICES_LINKS.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono-brand text-[10px] tracking-widest text-white/50 mb-5">
              CONTACT
            </div>
            <ul className="space-y-4 text-white/80">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#FF7A00]" />
                  <span className="font-mono-brand text-sm">
                    WhatsApp: {BRAND.phoneDigits}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={telUrl}
                  className="group inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF7A00]" />
                  <span className="font-mono-brand text-sm">
                    Call: {BRAND.phone}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF7A00] mt-0.5 shrink-0" />
                <span className="text-sm leading-relaxed">
                  Plot No. A/69, Kharavela Nagar,
                  <br />
                  Unit 3, Bhubaneswar,
                  <br />
                  Odisha 751001
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Wordmark */}
        <div className="relative mt-20 -mx-4">
          <div
            aria-hidden="true"
            className="font-display font-semibold tracking-tighter text-[26vw] leading-none text-transparent bg-clip-text select-none"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,81,0,0.35) 100%)",
            }}
          >
            wevaxio
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-white/10 text-sm text-white/50">
          <div>© 2026 Wevaxio. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/privacy"
              className="hover:text-white transition-colors"
              data-testid="footer-privacy-link"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-white transition-colors"
              data-testid="footer-terms-link"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/refund"
              className="hover:text-white transition-colors"
              data-testid="footer-refund-link"
            >
              Refund Policy
            </Link>
            <a
              href="#home"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              Back to top <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
