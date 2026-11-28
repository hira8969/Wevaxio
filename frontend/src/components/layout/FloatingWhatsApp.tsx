import React from 'react';
import { siWhatsapp } from 'simple-icons';
import { useSite } from '@/context/SiteContext';

export function FloatingWhatsApp() {
  const { getWhatsAppUrl } = useSite();

  return (
    <a
      href={getWhatsAppUrl('Hello WEVAXIO, I would like to discuss a project.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEVAXIO on WhatsApp"
      title="Chat with WEVAXIO on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-3 rounded-full border border-white/20 bg-[#25D366] py-2.5 pl-2.5 pr-5 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.65)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-[0_16px_34px_-8px_rgba(37,211,102,0.75)] active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/20">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-current"
          role="img"
          aria-label="WhatsApp"
        >
          <path d={siWhatsapp.path} />
        </svg>
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-sm font-bold tracking-tight">Chat on WhatsApp</span>
        <span className="mt-1 text-[11px] font-medium text-white/85">Let&apos;s talk about your project</span>
      </span>
    </a>
  );
}
