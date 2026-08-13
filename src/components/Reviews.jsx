import { Star, ExternalLink } from 'lucide-react';
import { resortData } from '../config/resortData';

export default function Reviews() {
  const renderStars = () => {
    const stars = [];
    const rating = parseFloat(resortData.googleRating);
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Star key={i} size={20} className="fill-gold text-gold flex-shrink-0" />
        );
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative inline-block text-gold flex-shrink-0">
            <Star size={20} className="text-gold" />
            <div className="absolute top-0 left-0 overflow-hidden w-1/2">
              <Star size={20} className="fill-gold text-gold" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} size={20} className="text-forest-light/20 flex-shrink-0" />
        );
      }
    }
    return stars;
  };

  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#FAF8F5] border-t border-forest-light/10 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest/5 text-forest border border-forest-light/10 mb-6">
          <Star size={14} className="fill-gold text-gold" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-wider">
            Google Reviews Summary
          </span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-6">
          {resortData.reviews.headline}
        </h2>

        <div className="h-[1px] w-24 bg-gold mx-auto my-6" />

        <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-sm border border-forest-light/5 max-w-xl mx-auto mb-10">
          <div className="flex flex-col items-center">
            <span className="font-serif text-5xl md:text-6xl font-bold text-forest-dark mb-3">
              {resortData.googleRating}
            </span>
            
            <div className="flex items-center gap-1.5 mb-4">
              {renderStars()}
            </div>

            <span className="font-sans text-xs tracking-wider text-forest-dark/50 uppercase font-semibold mb-2">
              Out of 5 Stars
            </span>
            <p className="font-sans text-sm text-forest-dark/85 font-light leading-relaxed max-w-sm">
              Based on verified ratings from our guests on Google Maps. We are proud to maintain a high-quality hospitality score.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={resortData.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-cream font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 shadow-md hover:translate-y-[-1px] w-full sm:w-auto"
          >
            <span>{resortData.reviews.ctaText}</span>
            <ExternalLink size={14} />
          </a>
          
          <a
            href={`${resortData.googleMapsDirectionsUrl}&showreviews=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-forest/20 hover:border-gold hover:text-gold text-forest-dark font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300 backdrop-blur-sm w-full sm:w-auto hover:translate-y-[-1px]"
          >
            <span>Share Your Experience</span>
          </a>
        </div>
      </div>
    </section>
  );
}
