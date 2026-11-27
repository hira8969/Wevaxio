import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export function FloatingWhatsApp() {
  const { getWhatsAppUrl } = useSite();

  return (
    <a
      href={getWhatsAppUrl('Hello WEVAXIO, I would like to discuss a project.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEVAXIO on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full border border-wvx-border bg-wvx-surface px-4 py-3 text-sm font-medium text-wvx-text shadow-lg hover:border-wvx-accent hover:bg-wvx-elevated active:scale-[0.98] transition-all"
    >
      <span className="h-2 w-2 rounded-full bg-wvx-accent" />
      <MessageCircle className="w-4 h-4 text-wvx-accent" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
