import React from "react";
import { motion } from "framer-motion";
import { whatsappUrl } from "@/lib/wevaxio";

const WhatsAppIcon = ({ size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.11 17.28c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.72.9-.88 1.09-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.63-1.54-1.9-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.86-2.05-.22-.53-.45-.46-.62-.47l-.53-.01c-.19 0-.49.07-.75.35s-1 .97-1 2.36 1.02 2.74 1.16 2.93c.14.19 2 3.06 4.85 4.29.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.11.55-.08 1.64-.67 1.87-1.31.23-.65.23-1.19.16-1.31-.07-.11-.25-.19-.53-.33zM16 3C9.37 3 4 8.37 4 15c0 2.36.68 4.55 1.86 6.4L4 29l7.79-1.83A11.94 11.94 0 0 0 16 28c6.63 0 12-5.37 12-12S22.63 3 16 3zm0 22c-1.86 0-3.66-.55-5.19-1.51l-.37-.22-4.62 1.09 1.11-4.5-.24-.38A9.94 9.94 0 0 1 6 15c0-5.51 4.49-10 10-10s10 4.49 10 10-4.49 10-10 10z" />
  </svg>
);

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wevaxio on WhatsApp"
      data-testid="floating-whatsapp-btn"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-5 right-5 z-[60] group"
    >
      <span className="relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_50px_-10px_rgba(37,211,102,0.7)] wa-pulse transition-transform duration-500 group-hover:scale-110">
        <WhatsAppIcon size={30} />
      </span>
      <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-neutral-950 text-white text-xs font-medium px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
        Chat with us on WhatsApp
      </span>
    </motion.a>
  );
}
