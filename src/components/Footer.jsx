import { MapPin, Phone, ArrowUp } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Stay', href: '#stay' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-forest-dark border-t border-forest-light/20 text-cream pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-forest-light/10">
          
          <div className="md:col-span-5 flex flex-col justify-start">
            <span className="font-serif text-2xl font-bold tracking-widest text-cream mb-2 block">
              {resortData.name}
            </span>
            <span className="text-[10px] tracking-[0.25em] text-gold uppercase font-sans font-medium mb-4 block">
              Valappurnadu, Tamil Nadu
            </span>
            <p className="font-sans text-xs sm:text-sm text-cream/70 font-light leading-relaxed max-w-sm mb-6">
              "Your peaceful escape in the hills." Experience quiet comfort, natural vistas, and welcoming hospitality in Valappurnadu.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col justify-start">
            <h4 className="font-serif text-base font-bold text-gold tracking-wide uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-xs sm:text-sm text-cream/75 hover:text-gold uppercase tracking-wider transition-colors duration-300 focus:outline-none"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col justify-start">
            <h4 className="font-serif text-base font-bold text-gold tracking-wide uppercase mb-5">
              Contact & Address
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start text-cream/75">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-1" />
                <span className="font-sans text-xs sm:text-sm font-light leading-relaxed">
                  {resortData.address}
                </span>
              </li>
              <li className="flex gap-3 items-center text-cream/75">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a
                  href={`tel:${resortData.phoneFormatted}`}
                  className="font-sans text-xs sm:text-sm font-medium hover:text-gold transition-colors duration-300"
                >
                  {resortData.phone}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/55 font-sans font-light">
          <p className="mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} {resortData.name}. All Rights Reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 hover:text-gold transition-colors duration-300 focus:outline-none uppercase tracking-wider text-[10px] font-bold"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={12} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
