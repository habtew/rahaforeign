import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Globe, Shield, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
          }}
        ></div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-green-400 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-bounce opacity-40" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-green-300 rounded-full animate-ping opacity-50" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-60 right-40 w-1 h-1 bg-white rounded-full animate-pulse opacity-70" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight">
              <span className="block opacity-0 animate-[slideInUp_1s_ease-out_0.2s_forwards]">
                {t('hero.title')}
              </span>
              <span className="block bg-gradient-to-r from-green-400 via-yellow-400 to-green-500 bg-clip-text text-transparent opacity-0 animate-[slideInUp_1s_ease-out_0.6s_forwards] dark:from-green-300 dark:via-yellow-300 dark:to-green-400">
                {t('hero.subtitle')}
              </span>
            </h1>
            
            {/* Animated underline */}
            <div className="flex justify-center">
              <div className="h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent w-0 animate-[expandWidth_1.5s_ease-out_1.2s_forwards]"></div>
            </div>
          </div>

          {/* Subheadline with typewriter effect */}
          <div className="opacity-0 animate-[fadeInUp_1s_ease-out_1.5s_forwards]">
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 dark:text-gray-100 max-w-4xl mx-auto leading-relaxed font-light">
              {t('hero.description')}
            </p>
          </div>

          {/* Key Features with staggered animation */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 opacity-0 animate-[fadeInUp_1s_ease-out_2s_forwards]">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-white font-medium text-sm md:text-base">Licensed & Verified</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Globe className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-medium text-sm md:text-base">Gulf Countries</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <Users className="w-5 h-5 text-green-400" />
              <span className="text-white font-medium text-sm md:text-base">3000+ Placed</span>
            </div>
          </div>

          {/* CTA Buttons with bounce animation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-[fadeInUp_1s_ease-out_2.5s_forwards]">
             
          </div>

          {/* Trust Badge with pulse animation */}
          <div className="flex justify-center opacity-0 animate-[fadeInUp_1s_ease-out_3s_forwards]">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-8 py-4 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <p className="text-white font-medium">
                🏆 <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 dark:from-yellow-300 dark:to-yellow-100 bg-clip-text text-transparent font-bold">{t('hero.certified')}</span>
              </p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-[fadeIn_1s_ease-out_4s_forwards]">
            <div className="flex flex-col items-center space-y-2 text-white/60">
              <span className="text-sm font-medium">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;