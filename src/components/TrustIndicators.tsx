import React from 'react';

const TrustIndicators = () => {
  const partners = [
    { name: 'Dubai Healthcare', logo: 'https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' },
    { name: 'Saudi Construction', logo: 'https://images.pexels.com/photos/210742/pexels-photo-210742.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' },
    { name: 'Qatar Hospitality', logo: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' },
    { name: 'Kuwait Oil & Gas', logo: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' },
    { name: 'Oman Transport', logo: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' },
    { name: 'Bahrain Tech', logo: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop' }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Trusted by Leading Employers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We partner with verified, reputable employers who value Ethiopian talent and provide excellent working conditions
          </p>
        </div>

        {/* Partner Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center mb-12">
          {partners.map((partner, index) => (
            <div key={index} className="flex justify-center">
              <div className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 hover:shadow-md transition-shadow">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🏛️</span>
              </div>
              <h3 className="font-semibold text-gray-800">Government Licensed</h3>
              <p className="text-sm text-gray-600">Ministry of Labor & Social Affairs</p>
              <p className="text-xs text-green-600 font-medium">License #: [LICENSE-NUMBER]</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🌐</span>
              </div>
              <h3 className="font-semibold text-gray-800">International Certified</h3>
              <p className="text-sm text-gray-600">CIETT Member Agency</p>
              <p className="text-xs text-blue-600 font-medium">Cert #: [CERT-NUMBER]</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="font-semibold text-gray-800">Embassy Recognized</h3>
              <p className="text-sm text-gray-600">Multiple Embassy Approvals</p>
              <p className="text-xs text-yellow-600 font-medium">Verified Partner Status</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;