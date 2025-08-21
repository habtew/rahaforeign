import React from 'react';
import { Shield, Users, FileCheck, DollarSign, GraduationCap, Headphones } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Licensed & Accredited',
      description: 'Fully licensed by Ethiopian government with international compliance certifications',
      color: 'text-green-500'
    },
    {
      icon: Users,
      title: 'Vetted Employers',
      description: 'All partner employers undergo strict verification and background checks',
      color: 'text-blue-500'
    },
    {
      icon: FileCheck,
      title: 'End-to-End Visa Processing',
      description: 'Complete visa and documentation support from application to arrival',
      color: 'text-purple-500'
    },
    {
      icon: DollarSign,
      title: 'Transparent Fee Structure',
      description: 'No hidden costs. Clear breakdown of all fees and payment schedules',
      color: 'text-yellow-500'
    },
    {
      icon: GraduationCap,
      title: 'Pre-Departure Training',
      description: 'Comprehensive orientation programs including language and cultural training',
      color: 'text-indigo-500'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Continuous support throughout your journey and during employment abroad',
      color: 'text-red-500'
    }
  ];

  return (
    <section className="section-spacing bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Job Raha?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're committed to ethical recruitment practices and ensuring the success 
            of both our candidates and employer partners
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover-lift border border-white border-opacity-20"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white bg-opacity-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certification Strip */}
        <div className="mt-16 text-center">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 border border-white border-opacity-20">
            <h3 className="text-2xl font-bold mb-4">Certified & Trusted</h3>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span>MoLSA Licensed</span>
              </div>
              <div className="flex items-center space-x-2">
                <FileCheck className="w-5 h-5 text-blue-500" />
                <span>ISO Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-500" />
                <span>IATA Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-yellow-500" />
                <span>Embassy Recognized</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;