import { MapPin, Phone, Compass, ArrowUpRight } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Location() {
  return (
    <section id="location" className="py-20 md:py-28 bg-cream scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
                LOCATION & DIRECTIONS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-6">
                Where to Find Us
              </h2>
              <div className="h-[1px] w-16 bg-gold my-4" />
              
              <p className="font-sans text-sm sm:text-base text-forest-dark/80 font-light leading-relaxed mb-8">
                Situated in the heart of <strong className="font-medium text-forest-dark">Valappurnadu</strong>, a beautiful hill-station environment in Tamil Nadu. Our resort offers a fresh mountain breeze, peaceful forests, and serene surroundings that makes it the perfect weekend getaway or holiday escape.
              </p>

              <div className="space-y-6 mb-10 bg-[#FAF8F5] p-6 sm:p-8 rounded-xl border border-forest-light/5 shadow-sm">
                <span className="font-serif text-xl font-bold text-forest-dark tracking-wide block border-b border-forest-light/10 pb-3">
                  {resortData.name}
                </span>

                <div className="flex gap-4 items-start text-forest-dark/80">
                  <MapPin size={20} className="text-gold flex-shrink-0 mt-1" />
                  <div>
                    <span className="block font-sans text-xs font-semibold tracking-wider uppercase text-forest-dark/40 mb-1">
                      Resort Address
                    </span>
                    <p className="font-sans text-sm font-light leading-relaxed">
                      {resortData.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start text-forest-dark/80">
                  <Phone size={20} className="text-gold flex-shrink-0 mt-1" />
                  <div>
                    <span className="block font-sans text-xs font-semibold tracking-wider uppercase text-forest-dark/40 mb-1">
                      Call / Reservation
                    </span>
                    <a
                      href={`tel:${resortData.phoneFormatted}`}
                      className="font-sans text-sm font-medium hover:text-gold transition-colors duration-300"
                    >
                      {resortData.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start text-forest-dark/80">
                  <Compass size={20} className="text-gold flex-shrink-0 mt-1" />
                  <div>
                    <span className="block font-sans text-xs font-semibold tracking-wider uppercase text-forest-dark/40 mb-1">
                      Environment
                    </span>
                    <p className="font-sans text-xs sm:text-sm font-light">
                      High altitude hill-station, peaceful, family & group friendly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <a
                href={resortData.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-cream font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 shadow-md hover:translate-y-[-1px] w-full sm:w-auto text-center justify-center"
              >
                <span>Get Directions</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative group min-h-[350px] lg:min-h-full">
            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-gold/30 to-forest-light/10 blur-lg opacity-30 group-hover:opacity-40 transition-opacity duration-500 z-0" />
            
            <div className="relative z-10 w-full h-full min-h-[350px] overflow-hidden rounded-2xl shadow-md border border-forest-light/15 bg-cream">
              <iframe
                title="SK Golden Villass Location Map"
                src={resortData.googleMapEmbedUrl}
                className="w-full h-full min-h-[350px] border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
