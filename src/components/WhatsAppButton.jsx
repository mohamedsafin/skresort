import { MessageCircle } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${resortData.whatsappNumber}?text=${encodeURIComponent(resortData.whatsappMessageBase)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-cream p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center border border-emerald-400/20 group focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-forest-dark"
      aria-label="Contact us on WhatsApp"
    >
      <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping opacity-75 z-0 group-hover:hidden" />
      <MessageCircle size={26} className="relative z-10 fill-cream text-emerald-500 stroke-[1.5]" />
      
      <span className="absolute right-14 bg-forest-dark text-cream text-[10px] tracking-wider uppercase font-semibold font-sans px-3 py-1.5 rounded-sm shadow-md border border-forest-light/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden sm:inline">
        WhatsApp Chat
      </span>
    </a>
  );
}
