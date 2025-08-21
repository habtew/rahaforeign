import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
 
const Contact = () => {
  const { t } = useLanguage();
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  });

  const offices = [
    {
      name: 'Head Office',
      address: 'Gojam bernda, Addis Ababa, Ethiopia',
      city: 'Addis Ababa',
      phone: '+251 92 765 0320',
      email: 'rahaforeignemploymentagent@gmail.com',
      whatsapp: '+251 92 765 0320',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM',
      isMain: true
    },
  ];

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'jobseeker', label: 'Job Seeker Support' },
    { value: 'employer', label: 'Employer Services' },
    { value: 'application', label: 'Application Status' },
    { value: 'complaint', label: 'Complaint/Feedback' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult("Sending....");
    
    const form = e.target as HTMLFormElement;
    const formDataObj = new FormData(form);

    // Add your Web3Forms access key here
    formDataObj.append("access_key", "c2f485e9-db41-4c7f-9cbb-75cb6f45991d");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj
      });

      const data = await response.json();

      if (data.success) {
        setResult("Form Submitted Successfully");
        form.reset();
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          type: 'general'
        });
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("An error occurred. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with our team of experts. We're here to answer your questions and guide you through your international employment journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('contact.sendMessage')}</h2>
              
              {result && (
                <div className={`mb-6 p-4 rounded-lg ${
                  result === "Form Submitted Successfully" 
                    ? "bg-green-50 border border-green-200 text-green-700" 
                    : result === "Sending...." 
                    ? "bg-blue-50 border border-blue-200 text-blue-700"
                    : "bg-red-50 border border-red-200 text-red-700"
                }`}>
                  {result}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.fullName')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.email')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.inquiryType')} *
                    </label>
                    <select
                      name="inquiry_type"
                      required
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      {inquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.subject')} *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('contact.message')} *
                  </label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder={t('contact.message')}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={result === "Sending...."}
                  className="w-full btn-primary py-3 rounded-lg font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {result === "Sending...." ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  ) : (
                    <Send className="w-5 h-5 mr-2" />
                  )}
                  {result === "Sending...." ? "Sending..." : t('contact.sendBtn')}
                </button>
              </form>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>{t('contact.quickResponse')}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">{t('contact.needHelp')}</h3>
              <div className="space-y-3">
                <a
                  href="tel:+251XXXXXXXXX"
                  className="flex items-center space-x-3 bg-white bg-opacity-20 rounded-lg p-3 hover:bg-opacity-30 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <div>
                    <p className="font-medium">{t('contact.callNow')}</p>
                    <p className="text-sm text-green-100">+251-XXX-XXX-XXX</p>
                  </div>
                </a>
                <a
                  href="https://wa.me/251XXXXXXXXX"
                  className="flex items-center space-x-3 bg-white bg-opacity-20 rounded-lg p-3 hover:bg-opacity-30 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <div>
                    <p className="font-medium">{t('contact.whatsappChat')}</p>
                    <p className="text-sm text-green-100">{t('contact.available247')}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Office Locations */}
            {offices.map((office, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{office.name}</h3>
                  {office.isMain && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Main Office
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">{office.address}</p>
                      <p className="text-gray-600 text-sm">{office.city}, Ethiopia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <a href={`tel:${office.phone}`} className="text-gray-700 hover:text-blue-600">
                      {office.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-purple-500" />
                    <a href={`mailto:${office.email}`} className="text-gray-700 hover:text-purple-600">
                      {office.email}
                    </a>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-green-500" />
                    <a href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, '')}`} className="text-gray-700 hover:text-green-600">
                      {office.whatsapp}
                    </a>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">{office.hours}</p>
                  </div>
                </div>
              </div>
            ))} 

            {/* Map Placeholder */}
            {/* <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Find Us</h3>
              <div className="h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-600">[Google Maps Integration]</p>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Click to view location on Google Maps and get directions
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;