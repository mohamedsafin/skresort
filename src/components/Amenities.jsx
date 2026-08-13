import { Mountain, Compass, Flame, Thermometer, Car, Heart } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Amenities() {
  const iconMap = {
    Mountain: Mountain,
    Compass: Compass,
    Flame: Flame,
    Thermometer: Thermometer,
    Car: Car,
    Heart: Heart,
  };

  return (
    <section id="amenities" className="py-20 md:py-28 bg-[#FAF8F5] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
            RESORT AMENITIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-4">
            Designed for Comfort
          </h2>
          <div className="h-[1px] w-24 bg-gold mx-auto my-6" />
          <p className="font-sans text-sm sm:text-base text-forest-dark/70 font-light leading-relaxed">
            We provide all the essentials to ensure your hill-station retreat is relaxing, safe, and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {resortData.amenities.map((amenity) => {
            const IconComponent = iconMap[amenity.icon] || Heart;
            return (
              <div
                key={amenity.name}
                className="flex items-start p-6 sm:p-8 bg-cream rounded-xl border border-forest-light/5 shadow-sm hover:shadow-md hover:border-gold/30 hover:translate-y-[-1px] transition-all duration-300 group"
              >
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg bg-forest/5 text-forest group-hover:bg-forest group-hover:text-gold transition-colors duration-300 mr-5">
                  <IconComponent size={22} className="stroke-[1.5]" />
                </div>
                
                <div>
                  <h3 className="font-serif text-lg font-bold text-forest-dark mb-2">
                    {amenity.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-forest-dark/65 font-light leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
