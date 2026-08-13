import { Users, CheckCircle2 } from 'lucide-react';
import { resortData } from '../config/resortData';
import { images } from '../config/images';

export default function Stay() {
  const handleBookNow = (e, roomName) => {
    e.preventDefault();
    
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const roomSelect = document.getElementById('room-select');
      if (roomSelect) {
        roomSelect.value = roomName;
        roomSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      
      const messageInput = document.getElementById('message');
      if (messageInput) {
        messageInput.value = `I would like to enquire about staying in the ${roomName}. Please share availability and rates.`;
        messageInput.dispatchEvent(new Event('change', { bubbles: true }));
      }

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

  return (
    <section id="stay" className="py-20 md:py-28 bg-[#FAF8F5] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
            ACCOMMODATIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-4">
            Stay Your Way
          </h2>
          <div className="h-[1px] w-24 bg-gold mx-auto my-6" />
          <p className="font-sans text-sm sm:text-base text-forest-dark/70 font-light leading-relaxed">
            Select from our range of comfortable hill-station lodging setups. We offer spacious layouts suitable for families, couples, and groups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {resortData.accommodations.map((room) => {
            const imgConfig = images[room.imageKey] || images.villaPremium;
            return (
              <div
                key={room.id}
                className="flex flex-col bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-forest-light/5 hover:border-gold/20 transition-all duration-500 hover:translate-y-[-4px] group"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-forest-dark">
                  <img
                    src={imgConfig.url}
                    alt={imgConfig.alt}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                    onError={(e) => {
                      e.target.parentNode.style.background = imgConfig.fallbackGradient;
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 to-transparent opacity-80" />
                  
                  <div className="absolute top-4 right-4 bg-forest-dark/85 backdrop-blur-sm text-cream py-2 px-4 rounded-full text-xs font-semibold tracking-wider font-sans border border-gold/20">
                    {room.price ? room.price : 'Rate: Contact Us'}
                  </div>
                </div>

                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest-dark mb-3 group-hover:text-gold transition-colors duration-300">
                      {room.name}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-forest-dark/70 font-light leading-relaxed mb-6">
                      {room.description}
                    </p>

                    <div className="flex items-center gap-2 mb-6 pb-6 border-b border-forest-light/10 text-forest-dark/85">
                      <Users size={16} className="text-gold" />
                      <span className="font-sans text-xs font-semibold tracking-wide">
                        Capacity: {room.capacity}
                      </span>
                    </div>

                    <div className="space-y-2 mb-8">
                      <span className="block font-sans text-[11px] font-bold uppercase tracking-wider text-forest-dark/40 mb-2">
                        Features Included:
                      </span>
                      {room.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-forest-dark/80">
                          <CheckCircle2 size={13} className="text-gold flex-shrink-0" />
                          <span className="font-sans text-xs font-light">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <button
                      onClick={(e) => handleBookNow(e, room.name)}
                      className="bg-forest hover:bg-forest-dark text-cream text-[11px] font-semibold tracking-wider uppercase py-3 px-2 rounded-sm border border-forest transition-all duration-300 text-center"
                    >
                      Book Now
                    </button>
                    <button
                      onClick={(e) => handleBookNow(e, room.name)}
                      className="border border-forest/20 hover:border-gold hover:text-gold text-forest-dark text-[11px] font-semibold tracking-wider uppercase py-3 px-2 rounded-sm transition-all duration-300 text-center"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
