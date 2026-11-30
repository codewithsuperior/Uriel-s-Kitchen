import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icon";

/** Floating "Order on WhatsApp" button, always within thumb reach. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-gold-500 bg-burgundy-900 p-3.5 text-cream-50 shadow-xl shadow-black/40 transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:py-3 sm:pl-3.5 sm:pr-4"
    >
      <WhatsAppIcon className="h-6 w-6 text-gold-400" />
      <span className="hidden text-xs font-semibold uppercase tracking-[0.15em] sm:inline">Order</span>
    </a>
  );
}
