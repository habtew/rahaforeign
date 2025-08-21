import React from 'react';
import { Shield, Users, Globe, Award, Target, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutUs = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: 'Ethical Recruitment',
      description: 'We adhere to the highest ethical standards, ensuring fair treatment and transparent processes for all candidates and employers.'
    },
    {
      icon: Heart,
      title: 'Worker Welfare',
      description: 'The safety, dignity, and well-being of our candidates is our top priority in every placement we make.'
    },
    {
      icon: Users,
      title: 'Professional Excellence',
      description: 'We maintain the highest standards of service delivery and professional conduct in all our operations.'
    },
    {
      icon: Globe,
      title: 'Global Connectivity',
      description: 'Building bridges between Ethiopian talent and international opportunities across the world.'
    }
  ];

  const milestones = [
    { year: '2015', event: 'Founded Job Raha with a vision to connect Ethiopian talent globally' },
    { year: '2017', event: 'Obtained official license from Ministry of Labor & Social Affairs' },
    { year: '2019', event: 'Reached 1,000 successful placements milestone' },
    { year: '2021', event: 'Expanded to 15 destination countries' },
    { year: '2023', event: 'Achieved 95% visa success rate and ISO certification' },
    { year: '2025', event: 'Now serving 25+ countries with 5,000+ successful placements' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Our Story */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 mb-12 transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('about.story')}</h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  Job Raha was founded with a simple yet powerful mission: to create opportunities 
                  for Ethiopian professionals to build successful careers abroad while ensuring their 
                  safety, dignity, and fair treatment throughout the process.
                </p>
                <p>
                  What started as a small recruitment agency has grown into one of Ethiopia's most 
                  trusted foreign employment agencies, with partnerships across 25+ countries and 
                  a track record of 5,000+ successful placements.
                </p>
                <p>
                  We believe that migration for employment should be a pathway to opportunity, not 
                  exploitation. Every service we provide, every partnership we form, and every 
                  candidate we place reflects our commitment to ethical recruitment practices.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Job Raha office"
                className="rounded-xl shadow-lg w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600 to-transparent opacity-20 rounded-xl"></div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-green-600 to-green-700 dark:from-green-500 dark:to-green-600 text-white rounded-xl p-8 text-center">
            <Target className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">{t('about.mission')}</h3>
            <p className="leading-relaxed">
              {t('about.missionText')}
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 dark:from-yellow-400 dark:to-yellow-500 text-gray-900 dark:text-gray-800 rounded-xl p-8 text-center">
            <Award className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">{t('about.vision')}</h3>
            <p className="leading-relaxed">
              {t('about.visionText')}
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 dark:from-red-400 dark:to-red-500 text-white rounded-xl p-8 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">{t('about.values')}</h3>
            <p className="leading-relaxed">
              {t('about.valuesText')}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-12">
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover-lift transition-colors">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 dark:from-green-500 dark:to-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">{value.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 mb-12 transition-colors">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white text-center mb-12">{t('about.journey')}</h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start">
                <div className="w-24 h-16 bg-gradient-to-br from-green-600 to-green-700 dark:from-green-500 dark:to-green-600 rounded-lg flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-white font-bold">{milestone.year}</span>
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-4 transition-colors">
                  <p className="text-gray-700 dark:text-gray-300">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-700 dark:to-gray-800 text-white rounded-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8">{t('about.certifications')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 dark:bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Government Licensed</h3>
              <p className="text-gray-300 dark:text-gray-200 text-sm">Ministry of Labor & Social Affairs</p>
              <p className="text-green-400 dark:text-green-300 text-xs mt-1">License #: [LICENSE-NUMBER]</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">International Certified</h3>
              <p className="text-gray-300 dark:text-gray-200 text-sm">CIETT Member Agency</p>
              <p className="text-blue-400 dark:text-blue-300 text-xs mt-1">Member #: [MEMBER-NUMBER]</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 dark:bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">ISO Certified</h3>
              <p className="text-gray-300 dark:text-gray-200 text-sm">Quality Management System</p>
              <p className="text-yellow-400 dark:text-yellow-300 text-xs mt-1">ISO 9001:2015</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;