import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Stay', href: '#stay' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-forest-dark/95 backdrop-blur-md shadow-lg py-4 border-b border-forest-light/20'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex flex-col group focus:outline-none"
          >
            <span className="font-serif text-xl md:text-2xl font-bold tracking-widest text-cream group-hover:text-gold transition-colors duration-300">
              {resortData.name}
            </span>
            <span className="text-[10px] md:text-[11px] tracking-[0.25em] text-gold uppercase font-sans font-medium">
              Valappurnadu
            </span>
          </a>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium tracking-wider text-cream/80 hover:text-gold uppercase transition-colors duration-300 font-sans focus:outline-none relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-gold hover:bg-gold-dark text-forest-dark font-sans text-xs font-semibold tracking-widest uppercase px-6 py-3 rounded-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-1px] focus:outline-none"
            >
              Book Your Stay
            </a>
          </div>

          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-cream hover:text-gold p-2 transition-colors duration-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-forest-dark/98 z-40 lg:hidden transition-all duration-500 flex flex-col justify-center items-center px-8 ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0 visible'
            : 'opacity-0 -translate-y-10 invisible'
        }`}
      >
        <div className="flex flex-col space-y-6 text-center">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{ transitionDelay: `${idx * 50}ms` }}
              className={`text-xl font-serif tracking-widest text-cream hover:text-gold uppercase transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <div
            className={`pt-8 transition-all duration-500 delay-350 ${
              isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-gold hover:bg-gold-dark text-forest-dark font-sans text-sm font-semibold tracking-widest uppercase px-8 py-4 rounded-sm block w-full transition-colors duration-300"
            >
              Book Your Stay
            </a>
            
            <a
              href={`tel:${resortData.phoneFormatted}`}
              className="flex items-center justify-center gap-2 mt-6 text-gold font-sans text-xs font-semibold uppercase tracking-widest"
            >
              <Phone size={14} />
              <span>{resortData.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
