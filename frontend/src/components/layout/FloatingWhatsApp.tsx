import React from 'react';
import { useSite } from '@/context/SiteContext';

export function FloatingWhatsApp() {
  const { getWhatsAppUrl } = useSite();

  return (
    <a
      href={getWhatsAppUrl('Hello WEVAXIO, I would like to discuss a project.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEVAXIO on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] pl-3 pr-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] hover:shadow-[0_14px_34px_-6px_rgba(37,211,102,0.7)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
        <svg
          viewBox="0 0 32 32"
          className="h-4 w-4 fill-current text-white"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.614 4.64 1.773 6.667L2.667 29.333l6.84-1.746A13.28 13.28 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667Zm7.773 18.88c-.32.907-1.88 1.733-2.6 1.84-.667.107-1.507.147-2.427-.147-.56-.173-1.28-.413-2.2-.813-3.867-1.667-6.387-5.573-6.587-5.84-.187-.253-1.573-2.093-1.573-3.987 0-1.893.987-2.827 1.333-3.213.347-.387.76-.48 1.013-.48.254 0 .507.003.734.013.24.013.56-.093.88.667.32.787 1.107 2.707 1.2 2.907.093.2.16.44.027.693-.12.267-.187.427-.373.653-.187.227-.387.507-.56.68-.187.187-.387.387-.16.76.213.373.96 1.587 2.067 2.573 1.427 1.267 2.627 1.667 3 1.853.373.187.587.16.8-.093.227-.253.933-1.08 1.187-1.453.24-.373.493-.307.827-.187.346.12 2.186 1.027 2.56 1.213.373.187.626.28.72.44.093.16.093.92-.227 1.827Z" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
      </span>
      <span className="hidden sm:inline tracking-tight">WhatsApp</span>
    </a>
  );
}
