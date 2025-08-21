import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useLanguage } from '../contexts/LanguageContext';

const ImageSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imagesPerView, setImagesPerView] = useState(1);
  const { images } = useAdmin();
  const { t } = useLanguage();
  


  // Update images per view based on screen size
  useEffect(() => {
    const updateImagesPerView = () => {
      if (window.innerWidth >= 1024) {
        setImagesPerView(3); // Large screens: 3 images
      } else if (window.innerWidth >= 768) {
        setImagesPerView(2); // Medium screens: 2 images
      } else {
        setImagesPerView(1); // Small screens: 1 image
      }
    };

    updateImagesPerView();
    window.addEventListener('resize', updateImagesPerView);
    return () => window.removeEventListener('resize', updateImagesPerView);
  }, []);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const maxSlide = Math.ceil(images.length / imagesPerView) - 1;
        return prev >= maxSlide ? 0 : prev + 1;
      });
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [images.length, imagesPerView]);

  const maxSlide = Math.ceil(images.length / imagesPerView) - 1;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
  };

  // Don't render if no images
  if (!images || images.length === 0) {
    return (
      <section className="section-spacing bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              {t('slideshow.title')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('slideshow.subtitle')}
            </p>
          </div>
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No images available. Please check back later.</p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="section-spacing bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('slideshow.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('slideshow.subtitle')}
          </p>
        </div>

        <div className="relative">
          {/* Main Slideshow Container */}
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / Math.ceil(images.length / imagesPerView))}%)`,
                width: `${Math.ceil(images.length / imagesPerView) * 100}%`
              }}
            >
              {Array.from({ length: Math.ceil(images.length / imagesPerView) }).map((_, slideIndex) => (
                <div 
                  key={slideIndex}
                  className={`grid gap-4 ${
                    imagesPerView === 1 ? 'grid-cols-1' : 
                    imagesPerView === 2 ? 'grid-cols-2' : 
                    'grid-cols-3'
                  }`}
                  style={{ width: `${100 / Math.ceil(images.length / imagesPerView)}%` }}
                >
                  {images
                    .slice(slideIndex * imagesPerView, (slideIndex + 1) * imagesPerView)
                    .map((image) => (
                      <div key={image.id} className="relative group">
                        <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                          <img
                            src={image.src} 
                            alt={image.alt} 
                            className="w-full h-64 md:h-80 lg:h-96 object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-gray-800/80 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-gray-800/80 rounded-full flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-colors shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(images.length / imagesPerView) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-8 bg-green-600 dark:bg-green-400' 
                    : 'w-4 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <div className="text-center mt-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {currentSlide + 1} of {Math.ceil(images.length / imagesPerView)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageSlideshow; 