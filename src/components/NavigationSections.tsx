// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Briefcase, FileText, MapPin, MessageSquare, ArrowRight } from 'lucide-react';

// const NavigationSections = () => {
//   const sections = [
//     {
//       icon: Briefcase,
//       title: 'Find Jobs',
//       description: 'Browse verified domestic work opportunities from trusted families across the Gulf region',
//       link: '/jobs',
//       color: 'from-blue-500 to-blue-600'
//     },
//     {
//       icon: FileText,
//       title: 'How to Apply',
//       description: 'Step-by-step guide through our application process, from registration to deployment',
//       link: '/how-to-apply',
//       color: 'from-green-500 to-green-600'
//     },
//     {
//       icon: MapPin,
//       title: 'Destinations',
//       description: 'Explore work opportunities across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain',
//       link: '/destinations',
//       color: 'from-purple-500 to-purple-600'
//     },
//     {
//       icon: MessageSquare,
//       title: 'Success Stories',
//       description: 'Read testimonials from successfully placed domestic workers and satisfied employers',
//       link: '/testimonials',
//       color: 'from-yellow-500 to-yellow-600'
//     }
//   ];

//   return (
//     <section className="section-spacing bg-gray-50 dark:bg-gray-900 transition-colors">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
//             Explore Our Platform
//           </h2>
//           <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//             Everything you need to start your journey to domestic work opportunities abroad
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {sections.map((section, index) => {
//             const IconComponent = section.icon;
//             return (
//               <Link
//                 key={index}
//                 to={section.link}
//                 className="group bg-white dark:bg-gray-800 rounded-xl shadow-md hover-lift overflow-hidden transition-colors border border-gray-200 dark:border-gray-700"
//               >
//                 <div className="p-8">
//                   <div className="flex items-start space-x-4">
//                     <div className={`w-16 h-16 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
//                       <IconComponent className="w-8 h-8 text-white" />
//                     </div>
//                     <div className="flex-1">
//                       <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
//                         {section.title}
//                       </h3>
//                       <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
//                         {section.description}
//                       </p>
//                       <div className="flex items-center text-green-600 dark:text-green-400 font-medium group-hover:translate-x-2 transition-transform duration-300">
//                         <span>Learn More</span>
//                         <ArrowRight className="w-4 h-4 ml-2" />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NavigationSections;


import React from 'react';
import { Briefcase, FileText, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const NavigationSections = () => {
  const { t } = useLanguage();

  const sections = [
    {
      icon: Briefcase,
      title: t('navigation.safeJobs'),
      description: t('navigation.safeJobsDesc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: t('navigation.completeSupport'),
      description: t('navigation.completeSupportDesc'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: MapPin,
      title: t('navigation.gulfPlacements'),
      description: t('navigation.gulfPlacementsDesc'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: MessageSquare,
      title: t('navigation.successStories'),
      description: t('navigation.successStoriesDesc'),
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  return (
    <section className="section-spacing bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('navigation.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('navigation.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const IconComponent = section.icon;
            return (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-xl shadow-md hover-lift overflow-hidden transition-colors border border-gray-200 dark:border-gray-700"
              >
                <div className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                        {section.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NavigationSections;