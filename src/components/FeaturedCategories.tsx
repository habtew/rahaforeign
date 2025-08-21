import React from 'react';
import { Heart, HardHat, Utensils, Home, Car, Laptop, Shield, ShoppingBag, ArrowRight, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FeaturedCategories = () => {
  const { t } = useLanguage();

  const categories = [
    {
      name: t('categories.housekeeping'),
      icon: Home,
      count: '180+ jobs',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'House Cleaners, Maids, Housekeepers'
    },
    {
      name: t('categories.childcare'),
      icon: Heart,
      count: '120+ jobs',
      gradient: 'from-pink-500 to-rose-500',
      description: 'Nannies, Babysitters, Child Caregivers'
    },
    {
      name: t('categories.cooking'),
      icon: Utensils,
      count: '95+ jobs',
      gradient: 'from-purple-500 to-indigo-500',
      description: 'House Cooks, Kitchen Helpers'
    },
    {
      name: t('categories.elderlyCare'),
      icon: Heart,
      count: '85+ jobs',
      gradient: 'from-green-500 to-emerald-500',
      description: 'Elder Caregivers, Companions'
    },
    {
      name: t('categories.gardening'),
      icon: Utensils,
      count: '45+ jobs',
      gradient: 'from-green-600 to-green-700',
      description: 'Gardeners, Landscapers'
    },
    {
      name: t('categories.driver'),
      icon: Car,
      count: '65+ jobs',
      gradient: 'from-gray-600 to-gray-700',
      description: 'Family Drivers, Personal Drivers'
    },
    {
      name: t('categories.petCare'),
      icon: Heart,
      count: '25+ jobs',
      gradient: 'from-yellow-500 to-orange-500',
      description: 'Pet Sitters, Dog Walkers'
    },
    {
      name: t('categories.generalHelper'),
      icon: Users,
      count: '55+ jobs',
      gradient: 'from-indigo-500 to-purple-500',
      description: 'House Helpers, General Assistants'
    }
  ];

  return (
    <section className="section-spacing bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('categories.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('categories.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              // Replaced Link with div
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-md hover-lift overflow-hidden transition-colors cursor-pointer" // Added cursor-pointer for better UX
              >
                <div className="p-6 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{category.name}</h3>
                  {/* <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{category.name}</h3> */}
                  <p className="text-green-600 font-medium mb-2">{category.count}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{category.description}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-green-600 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold">View Jobs</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
         
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;