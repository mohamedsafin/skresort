import { resortData } from '../config/resortData';
import { images } from '../config/images';

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-cream border-t border-forest-light/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
            RESORT EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-4">
            Embrace the Hill Life
          </h2>
          <div className="h-[1px] w-24 bg-gold mx-auto my-6" />
          <p className="font-sans text-sm sm:text-base text-forest-dark/70 font-light leading-relaxed">
            Take a deep breath and connect with the soothing elements of nature. Every corner of SK Golden Villass is curated to help you reset.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24">
          {resortData.experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            const imgConfig = images[exp.imageKey] || images.experienceMisty;
            
            return (
              <div
                key={exp.title}
                className={`flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-16 items-center`}
              >
                <div className="w-full lg:w-1/2 relative group">
                  <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-gold/20 to-forest-light/5 blur-md opacity-25 group-hover:opacity-40 transition-opacity duration-500" />
                  <div className="relative overflow-hidden rounded-2xl shadow-md aspect-[16/10] bg-forest-dark border border-forest-light/5">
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
                    <div className="absolute inset-0 bg-forest-dark/10 group-hover:bg-transparent transition-all duration-500" />
                  </div>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <span className="text-xs font-serif font-bold text-gold uppercase tracking-[0.2em] mb-2 block">
                    0{index + 1} . Experience
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-dark mb-4 leading-tight">
                    {exp.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-forest-dark/75 font-light leading-relaxed mb-6 max-w-xl">
                    {exp.description}
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <div className="h-[1px] w-8 bg-gold" />
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-forest-dark/40 font-semibold">
                      SK GOLDEN VILLASS
                    </span>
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
