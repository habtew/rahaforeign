import React, { useState } from 'react';
import { Star, Play, Quote, Filter } from 'lucide-react';

const Testimonials = () => {
  const [filter, setFilter] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      name: 'Almaz Tadesse',
      role: 'Registered Nurse',
      location: 'Dubai, UAE',
      flag: '🇦🇪',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'candidate',
      category: 'Healthcare',
      testimonial: 'Job Raha transformed my career. From the moment I applied until I started working in Dubai, their support was exceptional. The pre-departure training prepared me well for the cultural differences, and the job exactly matched what was promised. I now have a great salary, excellent benefits, and I\'m supporting my family back home.',
      hasVideo: true,
      featured: true
    },
    {
      id: 2,
      name: 'Mohammed Ahmed',
      role: 'Construction Supervisor',
      location: 'Riyadh, Saudi Arabia',
      flag: '🇸🇦',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'candidate',
      category: 'Construction',
      testimonial: 'I was skeptical about working abroad, but Job Raha\'s transparency and professionalism convinced me. They handled all my documents, prepared me for the interview, and even helped with my arrival in Riyadh. The job is exactly as described, and I\'m earning three times what I made in Ethiopia.',
      hasVideo: false,
      featured: true
    },
    {
      id: 3,
      name: 'Sarah Bekele',
      role: 'Hotel Manager',
      location: 'Doha, Qatar',
      flag: '🇶🇦',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'candidate',
      category: 'Hospitality',
      testimonial: 'The entire process with Job Raha was smooth and professional. They were honest about the challenges and realistic about the opportunities. I\'m now managing a team at a 5-star hotel in Doha, and it\'s been an incredible experience both professionally and personally.',
      hasVideo: true,
      featured: false
    },
    {
      id: 4,
      name: 'David Wilson',
      role: 'HR Director',
      location: 'Kuwait Healthcare Group',
      flag: '🇰🇼',
      image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'employer',
      category: 'Healthcare',
      testimonial: 'We\'ve been partnering with Job Raha for over 3 years. Their screening process is thorough, and the Ethiopian nurses we\'ve hired have been exceptional - professional, dedicated, and well-prepared. Job Raha handles all the compliance requirements perfectly.',
      hasVideo: false,
      featured: true
    },
    {
      id: 5,
      name: 'Rahel Mekonnen',
      role: 'Software Developer',
      location: 'Dubai, UAE',
      flag: '🇦🇪',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'candidate',
      category: 'IT',
      testimonial: 'As a software developer, I was looking for opportunities to work with cutting-edge technology. Job Raha found me a perfect position with a tech startup in Dubai. The visa process was handled efficiently, and I\'m now working on exciting projects while building my international experience.',
      hasVideo: true,
      featured: false
    },
    {
      id: 6,
      name: 'Ahmed Al-Mansouri',
      role: 'Operations Manager',
      location: 'Dubai Construction LLC',
      flag: '🇦🇪',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      rating: 5,
      type: 'employer',
      category: 'Construction',
      testimonial: 'The Ethiopian construction workers and supervisors we\'ve hired through Job Raha have consistently exceeded our expectations. They arrive well-trained, document-ready, and demonstrate strong work ethics. Job Raha\'s support continues even after placement.',
      hasVideo: false,
      featured: false
    }
  ];

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.type === filter);

  const categories = ['Healthcare', 'Construction', 'Hospitality', 'IT', 'All Industries'];

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Success Stories & Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from candidates who found their dream jobs and employers who found exceptional talent through Job Raha
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Stories
              </button>
              <button
                onClick={() => setFilter('candidate')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'candidate' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Job Seekers
              </button>
              <button
                onClick={() => setFilter('employer')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'employer' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Employers
              </button>
            </div>
            <div className="text-sm text-gray-600">
              Showing {filteredTestimonials.length} of {testimonials.length} testimonials
            </div>
          </div>
        </div>

        {/* Featured Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {filteredTestimonials.filter(t => t.featured).map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover-lift">
              {testimonial.hasVideo && (
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedVideo(testimonial.id)}
                      className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Play className="w-8 h-8 text-green-600 ml-1" />
                    </button>
                  </div>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {!testimonial.hasVideo && (
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                        <span className="text-xl">{testimonial.flag}</span>
                      </div>
                      <p className="text-green-600 font-medium">{testimonial.role}</p>
                      <p className="text-gray-600 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>

                <Quote className="w-8 h-8 text-green-500 mb-4" />
                <blockquote className="text-gray-700 italic leading-relaxed">
                  "{testimonial.testimonial}"
                </blockquote>

                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    testimonial.type === 'candidate' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-purple-100 text-purple-800'
                  }`}>
                    {testimonial.type === 'candidate' ? 'Job Seeker' : 'Employer'}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                    {testimonial.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Testimonials */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">All Testimonials</h2>
          {filteredTestimonials.filter(t => !t.featured).map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-sm p-6 hover-lift">
              <div className="flex items-start space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                        <span className="text-xl">{testimonial.flag}</span>
                        {testimonial.hasVideo && (
                          <button
                            onClick={() => setSelectedVideo(testimonial.id)}
                            className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full flex items-center"
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Video
                          </button>
                        )}
                      </div>
                      <p className="text-green-600 font-medium">{testimonial.role}</p>
                      <p className="text-gray-600 text-sm">{testimonial.location}</p>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-gray-700 italic leading-relaxed">
                    "{testimonial.testimonial}"
                  </blockquote>
                  <div className="mt-3 flex items-center space-x-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      testimonial.type === 'candidate' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {testimonial.type === 'candidate' ? 'Job Seeker' : 'Employer'}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                      {testimonial.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Share Your Success Story</h2>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Have you found success through Job Raha? We'd love to hear from you and share your journey with others.
            </p>
            <button className="btn-secondary px-8 py-3 rounded-lg font-semibold">
              Submit Your Story
            </button>
          </div>
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Video Testimonial</h3>
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-600">[Video Player Placeholder]</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonials;