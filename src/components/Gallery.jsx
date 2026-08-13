import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { images } from '../config/images';

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [
    { key: 'all', label: 'All Images' },
    { key: 'rooms', label: 'Rooms' },
    { key: 'exterior', label: 'Exterior' },
    { key: 'nature', label: 'Nature' },
    { key: 'facilities', label: 'Facilities' },
  ];

  const filteredImages = selectedFilter === 'all'
    ? images.gallery
    : images.gallery.filter(img => img.category === selectedFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredImages]);

  const handleOpenLightbox = (imgId) => {
    const index = filteredImages.findIndex(img => img.id === imgId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex + 1) % filteredImages.length);
    }
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prevIndex) => (prevIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-cream scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-gold font-sans font-bold mb-3 block">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-forest-dark mb-4">
            Gallery Showcase
          </h2>
          <div className="h-[1px] w-24 bg-gold mx-auto my-6" />
          <p className="font-sans text-sm sm:text-base text-forest-dark/70 font-light leading-relaxed">
            Take a visual tour around SK Golden Villass. Explore our exterior structures, cozy room interior spaces, and beautiful nature views.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 md:mb-16">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setSelectedFilter(cat.key);
                setLightboxIndex(null);
              }}
              className={`font-sans text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-full border transition-all duration-300 ${
                selectedFilter === cat.key
                  ? 'bg-forest border-forest text-cream shadow-sm'
                  : 'bg-transparent border-forest/10 text-forest hover:border-gold hover:text-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => handleOpenLightbox(img.id)}
              className="relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg aspect-[4/3] cursor-pointer group bg-forest-dark border border-forest-light/5"
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                onError={(e) => {
                  e.target.parentNode.style.background = img.fallbackGradient;
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-forest-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                <span className="text-gold font-sans text-[10px] tracking-[0.2em] uppercase font-bold mb-1">
                  {img.category}
                </span>
                <p className="text-cream font-serif text-base text-center font-medium max-w-[80%] leading-snug">
                  {img.alt}
                </p>
                <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center text-gold mt-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  +
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-forest-dark/95 z-50 flex items-center justify-center p-4 md:p-8 animate-fade-in"
          onClick={handleCloseLightbox}
        >
          <button
            onClick={handleCloseLightbox}
            className="absolute top-6 right-6 text-cream/70 hover:text-gold p-2 transition-colors duration-300 focus:outline-none z-55 bg-forest-dark/40 rounded-full"
            aria-label="Close Gallery Lightbox"
          >
            <X size={26} />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 text-cream/70 hover:text-gold p-3 transition-colors duration-300 focus:outline-none z-55 bg-forest-dark/40 rounded-full"
            aria-label="Previous Image"
          >
            <ChevronLeft size={28} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 text-cream/70 hover:text-gold p-3 transition-colors duration-300 focus:outline-none z-55 bg-forest-dark/40 rounded-full"
            aria-label="Next Image"
          >
            <ChevronRight size={28} />
          </button>

          <div
            className="max-w-4xl max-h-[80vh] flex flex-col items-center select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-lg bg-forest-dark border border-forest-light/10 shadow-2xl max-w-full">
              <img
                src={filteredImages[lightboxIndex].url}
                alt={filteredImages[lightboxIndex].alt}
                className="max-w-full max-h-[70vh] object-contain block"
                onError={(e) => {
                  e.target.parentNode.style.width = '600px';
                  e.target.parentNode.style.height = '400px';
                  e.target.parentNode.style.background = filteredImages[lightboxIndex].fallbackGradient;
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="mt-4 text-center">
              <span className="text-gold font-sans text-[10px] tracking-[0.25em] uppercase font-bold block mb-1">
                {filteredImages[lightboxIndex].category}
              </span>
              <p className="text-cream/90 font-serif text-lg font-medium">
                {filteredImages[lightboxIndex].alt}
              </p>
              <span className="text-cream/40 font-sans text-xs mt-2 block">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
