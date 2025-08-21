import React from 'react';
import { Users, Shield, FileCheck, DollarSign, GraduationCap, Headphones } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const OurServices = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Shield,
      title: t('services.licensed'),
      description: t('services.licensedDesc'),
      color: 'text-green-500'
    },
    {
      icon: Users,
      title: t('services.vetted'),
      description: t('services.vettedDesc'),
      color: 'text-blue-500'
    },
    {
      icon: FileCheck,
      title: t('services.visa'),
      description: t('services.visaDesc'),
      color: 'text-purple-500'
    },
    {
      icon: DollarSign,
      title: t('services.transparent'),
      description: t('services.transparentDesc'),
      color: 'text-yellow-500'
    },
    {
      icon: GraduationCap,
      title: t('services.training'),
      description: t('services.trainingDesc'),
      color: 'text-indigo-500'
    },
    {
      icon: Headphones,
      title: t('services.support'),
      description: t('services.supportDesc'),
      color: 'text-red-500'
    }
  ];

  return (
    <section className="section-spacing bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-50 dark:bg-gray-700 rounded-xl p-6 hover-lift border border-gray-200 dark:border-gray-600 transition-colors"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <IconComponent className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Complete Support Package</h3>
            <p className="text-green-100 max-w-2xl mx-auto">
              From initial application to successful placement, we handle every aspect of your journey abroad
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Document Preparation</h4>
              <p className="text-sm text-green-100">Complete assistance with all required paperwork and certifications</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Interview Coaching</h4>
              <p className="text-sm text-green-100">Professional preparation for employer interviews and assessments</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Cultural Orientation</h4>
              <p className="text-sm text-green-100">Essential training on customs, language, and workplace expectations</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Medical Assistance</h4>
              <p className="text-sm text-green-100">Coordination of required medical examinations and health certificates</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Travel Arrangements</h4>
              <p className="text-sm text-green-100">Complete flight booking and arrival coordination services</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">Ongoing Support</h4>
              <p className="text-sm text-green-100">Continuous assistance during your employment period abroad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServices;