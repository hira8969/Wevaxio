import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LogoWordmark } from "@/components/Logo";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function LegalLayout({ title, updated, children, testid }) {
  return (
    <div className="relative min-h-screen" data-testid={testid}>
      <header className="border-b border-neutral-950/10">
        <div className="container-wide py-6 flex items-center justify-between">
          <Link to="/" aria-label="Back to home">
            <LogoWordmark />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-[#FF5100] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
        </div>
      </header>

      <main className="container-wide py-16 md:py-24">
        <div className="max-w-3xl">
          <div className="font-mono-brand text-[11px] tracking-[0.25em] uppercase text-[#FF5100] mb-6">
            — Legal
          </div>
          <h1 className="font-display font-medium text-4xl md:text-6xl leading-[0.95] tracking-tighter">
            {title}
          </h1>
          <p className="mt-4 text-sm text-neutral-500">Last updated: {updated}</p>
          <div className="prose prose-neutral max-w-none mt-12 space-y-6 text-neutral-700 leading-relaxed">
            {children}
          </div>
        </div>
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
