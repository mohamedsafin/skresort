import { Sparkles, Mountain, Home, Users } from 'lucide-react';
import { resortData } from '../config/resortData';
import { images } from '../config/images';

export default function About() {
  const iconMap = {
    Sparkles: Sparkles,
    Mountain: Mountain,
    Home: Home,
    Users: Users
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-cream scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 relative group">
            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-gold/30 to-forest-light/10 blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500 z-0" />
            
            <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] bg-forest-dark border border-forest-light/10">
              <img
                src={images.aboutImg.url}
                alt={images.aboutImg.alt}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                onError={(e) => {
                  e.target.parentNode.style.background = images.aboutImg.fallbackGradient;
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-forest-dark/10 group-hover:bg-transparent transition-all duration-500" />
            </div>

            <div className="absolute bottom-6 -right-4 md:-right-6 z-20 bg-forest-dark text-cream p-4 md:p-6 rounded-lg shadow-lg border border-forest-light/20 hidden sm:block max-w-[200px]">
              <span className="block text-gold text-2xl font-serif font-bold mb-1">100%</span>
              <span className="block text-[11px] uppercase tracking-wider text-cream/70 font-sans leading-tight">
                Natural & Calm Environment
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3">
              {resortData.about.welcomeLabel}
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-6 leading-tight">
              {resortData.about.heading}
            </h2>

            <p className="font-sans text-sm sm:text-base text-forest-dark/85 font-light leading-relaxed mb-10 tracking-wide">
              {resortData.about.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {resortData.about.highlights.map((highlight) => {
                const IconComponent = iconMap[highlight.icon] || Sparkles;
                return (
                  <div
                    key={highlight.title}
                    className="flex flex-col p-5 bg-[#FAF8F5] rounded-xl border border-forest-light/5 shadow-sm hover:shadow-md hover:border-gold/30 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-forest/5 text-forest group-hover:bg-forest group-hover:text-gold transition-colors duration-300 mb-4">
                      <IconComponent size={20} className="stroke-[1.75]" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-forest-dark mb-1">
                      {highlight.title}
                    </h3>
                    <p className="font-sans text-xs text-forest-dark/70 font-light leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
