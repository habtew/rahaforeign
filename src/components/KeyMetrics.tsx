import React from 'react';
import { Users, Globe, TrendingUp, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const KeyMetrics = () => {
  const { t } = useLanguage();

  const metrics = [
    {
      icon: Users,
      number: '3,000+',
      label: t('metrics.placed'),
      description: 'Domestic workers placed abroad'
    },
    {
      icon: Globe,
      number: '6',
      label: t('metrics.countries'),
      description: 'Primary destinations in Middle East'
    },
    {
      icon: TrendingUp,
      number: '95%',
      label: t('metrics.visaRate'),
      description: 'Successful visa approvals'
    },
    {
      icon: Award,
      number: '150+',
      label: t('metrics.employers'),
      description: 'Trusted families and employers'
    }
  ];

  return (
    <section className="section-spacing bg-gradient-to-r from-green-600 to-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('metrics.title')}
          </h2>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            {t('metrics.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-white bg-opacity-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-10 h-10 text-yellow-400" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {metric.number}
                </div>
                <h3 className="text-lg font-semibold text-yellow-200 mb-2">
                  {metric.label}
                </h3>
                <p className="text-green-100 text-sm">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyMetrics;