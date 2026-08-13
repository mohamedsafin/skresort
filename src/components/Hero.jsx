import { ChevronDown } from 'lucide-react';
import { resortData } from '../config/resortData';
import { images } from '../config/images';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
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
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      style={{
        background: images.heroBg.fallbackGradient
      }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={images.heroBg.url}
          alt={images.heroBg.alt}
          className="w-full h-full object-cover object-center animate-fade-in"
          loading="eager"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/60 to-forest-dark/85 z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center text-cream flex flex-col items-center">
        <span className="text-[11px] md:text-xs tracking-[0.4em] uppercase text-gold font-sans font-semibold mb-6 animate-pulse-slow">
          Welcome to Kolli Hills
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight max-w-4xl text-cream drop-shadow-sm">
          Escape to the Hills. <br />
          <span className="text-gold-gradient">Stay in Comfort.</span>
        </h1>

        <p className="font-sans text-base sm:text-lg md:text-xl text-cream/90 font-light max-w-2xl leading-relaxed mb-12 tracking-wide">
          Experience a peaceful hill-station getaway surrounded by nature at{' '}
          <strong className="font-medium text-cream">{resortData.name}</strong>,{' '}
          Valappurnadu.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-md">
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-forest-dark font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 shadow-lg hover:shadow-gold/25 hover:translate-y-[-2px] text-center"
          >
            Book Your Stay
          </a>
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, '#about')}
            className="w-full sm:w-auto border border-cream/35 hover:border-gold hover:text-gold text-cream font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 backdrop-blur-sm hover:translate-y-[-2px] text-center"
          >
            Explore the Resort
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, '#about')}
          className="text-cream/60 hover:text-gold transition-colors duration-300 flex flex-col items-center focus:outline-none"
          aria-label="Scroll Down"
        >
          <span className="font-sans text-[10px] tracking-[0.25em] uppercase mb-2">Explore</span>
          <div className="scroll-indicator">
            <ChevronDown size={20} className="animate-bounce text-gold mt-1" />
          </div>
        </a>
      </div>
    </section>
  );
}
