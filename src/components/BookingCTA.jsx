import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function BookingCTA() {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const whatsappLink = `https://wa.me/${resortData.whatsappNumber}?text=${encodeURIComponent(resortData.whatsappMessageBase)}`;

  return (
    <section className="relative py-16 md:py-24 bg-forest-dark border-t border-forest-light/10 text-cream overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold via-forest-dark to-forest-dark z-0" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-4 block">
          RESERVE YOUR STAY
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 max-w-3xl leading-tight">
          Your Hill Escape Starts Here
        </h2>

        <p className="font-sans text-sm sm:text-base text-cream/80 font-light max-w-xl leading-relaxed mb-10 tracking-wide">
          Plan your stay at SK Golden Villass and experience the calm of the hills.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-2xl">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-forest-dark font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 shadow-md hover:shadow-gold/10 hover:translate-y-[-1px]"
          >
            <Calendar size={15} />
            <span>Book Your Stay</span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-cream font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 hover:translate-y-[-1px]"
          >
            <MessageSquare size={15} className="fill-cream/20" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href={`tel:${resortData.phoneFormatted}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-cream/25 hover:border-gold hover:text-gold text-cream font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 hover:translate-y-[-1px] backdrop-blur-sm"
          >
            <Phone size={14} />
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
