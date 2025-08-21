import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Users, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FeaturedJobs = () => {
  const { t } = useLanguage();

  const featuredJobs = [
    {
      id: 1,
      title: 'Live-in Housekeeper',
      employer: 'Al-Rashid Family',
      location: 'Dubai, UAE',
      country: 'UAE',
      flag: '🇦🇪',
      salary: '$450 - $650',
      type: 'Full-time',
      posted: '2 days ago',
      deadline: '15 days left',
      description: 'Seeking experienced housekeeper for villa maintenance',
      verified: true
    },
    {
      id: 2,
      title: 'Nanny for 2 Children',
      employer: 'Al-Mansouri Family',
      location: 'Riyadh, Saudi Arabia',
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      salary: '$500 - $700',
      type: 'Full-time',
      posted: '1 day ago',
      deadline: '12 days left',
      description: 'Caring for 2 children (ages 3 and 7) in Riyadh',
      verified: true
    },
    {
      id: 3,
      title: 'House Cook',
      employer: 'Al-Thani Family',
      location: 'Doha, Qatar',
      country: 'Qatar',
      flag: '🇶🇦',
      salary: '$550 - $750',
      type: 'Full-time',
      posted: '3 days ago',
      deadline: '20 days left',
      description: 'Prepare traditional and international meals for family',
      verified: true
    },
    {
      id: 4,
      title: 'Elderly Caregiver',
      employer: 'Al-Sabah Family',
      location: 'Kuwait City, Kuwait',
      country: 'Kuwait',
      flag: '🇰🇼',
      salary: '$600 - $800',
      type: 'Full-time',
      posted: '1 day ago',
      deadline: '18 days left',
      description: 'Compassionate care for elderly family member',
      verified: true
    },
    {
      id: 5,
      title: 'Family Driver',
      employer: 'Al-Hinai Family',
      location: 'Muscat, Oman',
      country: 'Oman',
      flag: '🇴🇲',
      salary: '$400 - $550',
      type: 'Full-time',
      posted: '4 days ago',
      deadline: '10 days left',
      description: 'Safe transportation for family members',
      verified: true
    },
    {
      id: 6,
      title: 'House Cleaner',
      employer: 'Al-Khalifa Family',
      location: 'Manama, Bahrain',
      country: 'Bahrain',
      flag: '🇧🇭',
      salary: '$380 - $520',
      type: 'Full-time',
      posted: '2 days ago',
      deadline: '14 days left',
      description: 'Maintain cleanliness of family residence',
      verified: true
    }
  ];

  return (
    <section className="section-spacing bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {t('jobs.featured')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t('jobs.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job) => (
            <div key={job.id} className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl shadow-sm hover-lift overflow-hidden transition-colors">
              <div className="p-6">
                {/* Job Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{job.flag}</span>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{job.country}</span>
                      {job.verified && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          ✓ {t('jobs.verified')}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">{job.title}</h3>
                   
                    <p className="text-gray-600 dark:text-gray-300 font-medium">{job.employer}</p>
                  </div>
                </div>

                {/* Job Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="w-4 h-4 mr-2 text-green-500" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <DollarSign className="w-4 h-4 mr-2 text-green-500" />
                    <span className="text-sm font-medium">{job.salary}/{t('jobs.month')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-600 dark:text-gray-300">
                      <Clock className="w-4 h-4 mr-2 text-yellow-500" />
                      <span>{job.posted}</span>
                    </div>
                    <span className="text-red-600 font-medium">{job.deadline}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{job.description}</p>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link
                    to={`/jobs/${job.id}`}
                    className="flex-1 btn-primary py-2 px-4 rounded-lg text-center font-medium"
                  >
                    {t('jobs.applyNow')}
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                    <span className="sr-only">Save job</span>
                    ♡
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/jobs"
            className="inline-flex items-center btn-secondary px-8 py-3 rounded-lg font-semibold"
          >
            {t('jobs.viewAll')}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;