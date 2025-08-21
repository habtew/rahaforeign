import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TestimonialsSlider = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      name: 'Almaz Tadesse',
      role: 'Domestic work',
      location: 'Dubai, UAE',
      // ## MODIFIED: Image replaced with an initial-based placeholder
      image: 'https://ui-avatars.com/api/?name=Almaz+Tadesse&background=random&color=fff&size=128',
      text: 'Raha Foreign Employment made my dream of working in Dubai a reality. Their support throughout the visa process was exceptional, and the job they found matches exactly what I was looking for.',
      rating: 5,
      flag: '🇦🇪'
    },
    {
      name: 'Meron Ayele',
      role: 'Domestic work',
      location: 'Muscat, Oman',
      // ## MODIFIED: Image replaced with an initial-based placeholder
      image: 'https://ui-avatars.com/api/?name=Meron+Ayele&background=random&color=fff&size=128',
      text: 'Professional, honest, and reliable. The agency helped me secure a position in Oman with excellent benefits. I recommend them to anyone seeking opportunities abroad.',
      rating: 5,
      flag: '🇴🇲'
    },
    {
      name: 'Sarah Bekele',
      role: 'Housekeeper',
      location: 'Manama, Bahrain',
      // ## MODIFIED: Image replaced with an initial-based placeholder
      image: 'https://ui-avatars.com/api/?name=Sarah+Bekele&background=random&color=fff&size=128',
      text: 'From the initial application to my arrival in Bahrain, the team provided comprehensive support. The pre-departure training was incredibly helpful.',
      rating: 5,
      flag: '🇧🇭'
    },
    {
      name: 'Lina Abebe',
      role: 'Child Caregiver',
      location: 'Kuwait City, Kuwait',
      // ## MODIFIED: Image replaced with an initial-based placeholder
      image: 'https://ui-avatars.com/api/?name=Lina+Abebe&background=random&color=fff&size=128',
      text: 'I am so grateful to the team at Raha Foreign Employment. They were transparent and supportive, and now I have a wonderful job in Kuwait with a kind family.',
      rating: 5,
      flag: '🇰🇼'
    }
  ];
  

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <Quote className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl md:text-2xl text-gray-800 font-medium italic leading-relaxed mb-8">
                  "{testimonials[currentSlide].text}"
                </blockquote>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-gray-800">{testimonials[currentSlide].name}</p>
                    <span className="text-xl">{testimonials[currentSlide].flag}</span>
                  </div>
                  <p className="text-green-600 font-medium">{testimonials[currentSlide].role}</p>
                  <p className="text-gray-600 text-sm">{testimonials[currentSlide].location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-green-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;