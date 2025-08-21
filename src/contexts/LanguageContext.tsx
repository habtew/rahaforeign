import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Trusted Domestic Work',
    'hero.subtitle': 'Opportunities Abroad',
    'hero.description': 'Licensed agency specializing in domestic work placements with verified employers, transparent processes, and complete visa support for household professionals',
    'hero.certified': 'Certified by Ministry of Labor & Social Affairs',
    
    // Categories
    'categories.title': 'Popular Job Categories',
    'categories.subtitle': 'Explore high-demand opportunities across various industries in top destinations',
    'categories.housekeeping': 'Housekeeping',
    'categories.childcare': 'Childcare',
    'categories.cooking': 'Cooking',
    'categories.elderlyCare': 'Elderly Care',
    'categories.gardening': 'Gardening',
    'categories.driver': 'Driver (Family)',
    'categories.petCare': 'Pet Care',
    'categories.generalHelper': 'General Helper',
    'categories.viewAll': 'View All Categories',
    
    // Services
    'services.title': 'Our Comprehensive Services',
    'services.subtitle': 'We provide end-to-end support for domestic workers seeking opportunities abroad, ensuring a safe, transparent, and successful journey',
    'services.licensed': 'Licensed & Accredited',
    'services.licensedDesc': 'Fully licensed by Ethiopian government with international compliance certifications',
    'services.vetted': 'Vetted Employers',
    'services.vettedDesc': 'All partner employers undergo strict verification and background checks',
    'services.visa': 'End-to-End Visa Processing',
    'services.visaDesc': 'Complete visa and documentation support from application to arrival',
    'services.transparent': 'Transparent Fee Structure',
    'services.transparentDesc': 'No hidden costs. Clear breakdown of all fees and payment schedules',
    'services.training': 'Pre-Departure Training',
    'services.trainingDesc': 'Comprehensive orientation programs including language and cultural training',
    'services.support': '24/7 Support',
    'services.supportDesc': 'Continuous support throughout your journey and during employment abroad',
    
    // Metrics
    'metrics.title': 'Our Track Record',
    'metrics.subtitle': 'Numbers that speak to our commitment and success in connecting talent globally',
    'metrics.placed': 'Candidates Successfully Placed',
    'metrics.countries': 'Gulf Countries Served',
    'metrics.visaRate': 'Visa Success Rate',
    'metrics.employers': 'Verified Employers',
    
    // About Us
    'about.title': 'About Job Raha',
    'about.subtitle': 'Leading the way in ethical foreign employment services, connecting Ethiopian professionals with verified international opportunities since 2015',
    'about.story': 'Our Story',
    'about.mission': 'Our Mission',
    'about.missionText': 'To provide ethical, transparent, and comprehensive foreign employment services that create life-changing opportunities for Ethiopian professionals.',
    'about.vision': 'Our Vision',
    'about.visionText': 'To be the most trusted bridge connecting Ethiopian talent with global opportunities, setting the standard for ethical recruitment practices.',
    'about.values': 'Our Values',
    'about.valuesText': 'Integrity, transparency, worker welfare, professional excellence, and continuous innovation in our service delivery.',
    'about.journey': 'Our Journey',
    'about.certifications': 'Licenses & Certifications',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Get in touch with our team of experts. We\'re here to answer your questions and guide you through your international employment journey.',
    'contact.sendMessage': 'Send Us a Message',
    'contact.fullName': 'Full Name',
    'contact.email': 'Email Address',
    'contact.phone': 'Phone Number',
    'contact.inquiryType': 'Inquiry Type',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.sendBtn': 'Send Message',
    'contact.quickResponse': 'Quick Response: We typically respond to inquiries within 24 hours during business days.',
    'contact.needHelp': 'Need Immediate Help?',
    'contact.callNow': 'Call Us Now',
    'contact.whatsappChat': 'WhatsApp Chat',
    'contact.available247': 'Available 24/7',
    
    // Team
    'team.title': 'Meet Our Expert Team',
    'team.subtitle': 'Our experienced professionals are dedicated to making your international employment journey smooth, successful, and secure',
    
    // Slideshow
    'slideshow.title': 'Our Success Stories',
    'slideshow.subtitle': 'Celebrating the dedicated individuals who have found fulfilling careers through Raha Employment Agency.',
    
    // Navigation Sections
    'navigation.title': 'Your Gateway to Opportunities Abroad',
    'navigation.subtitle': 'As a premier domestic employment agency in Bannikuppe, we connect hardworking individuals with trusted employers in the Gulf.',
    'navigation.safeJobs': 'Safe & Verified Jobs',
    'navigation.safeJobsDesc': 'Your safety is our priority. We personally vet every employer to ensure you are placed in a secure and respectful working environment.',
    'navigation.completeSupport': 'Complete Support & Guidance',
    'navigation.completeSupportDesc': 'We handle everything for you. Our team assists with paperwork, visa applications, and training, making your transition abroad seamless.',
    'navigation.gulfPlacements': 'Gulf Country Placements',
    'navigation.gulfPlacementsDesc': 'We specialize in providing opportunities across the Gulf, including Saudi Arabia, the UAE, Qatar, Kuwait, Oman, and Bahrain.',
    'navigation.successStories': 'Real Success Stories',
    'navigation.successStoriesDesc': 'Learn about the many people from our region who have built better lives for their families through our dedicated placement services.',
    
    // Testimonials
    'testimonials.title': 'Success Stories',
    'testimonials.subtitle': 'Hear from our successfully placed candidates and satisfied employer partners',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.submit': 'Submit',
    'common.close': 'Close',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.apply': 'Apply',
    'common.contact': 'Contact',
    'common.more': 'More',
    'common.less': 'Less',
  },
  am: {
    // Navigation
    'nav.home': 'መነሻ',
    'nav.about': 'ስለ እኛ',
    'nav.contact': 'አግኙን',
    
    // Hero Section
    'hero.title': 'የተመሰከረ የቤት ውስጥ',
    'hero.subtitle': 'የስራ እድሎች በውጭ አገር',
    'hero.description': 'በተረጋገጡ አሰሪዎች፣ ግልጽ ሂደቶች እና ለቤት ውስጥ ባለሙያዎች ሙሉ ቪዛ ድጋፍ በመስጠት በቤት ውስጥ ስራ ምደባ ላይ የተካነ ፈቃድ ያለው ኤጀንሲ',
    'hero.certified': 'በሰራተኛ እና ማህበራዊ ጉዳይ ሚኒስቴር የተመሰከረ',
    
    // Categories
    'categories.title': 'ተወዳጅ የስራ ምድቦች',
    'categories.subtitle': 'በተለያዩ ኢንዱስትሪዎች ውስጥ በከፍተኛ ፍላጎት ያሉ እድሎችን በምርጥ መድረሻዎች ያስሱ',
    'categories.housekeeping': 'የቤት ጠባቂነት',
    'categories.childcare': 'የልጆች እንክብካቤ',
    'categories.cooking': 'ምግብ ማብሰል',
    'categories.elderlyCare': 'የአረጋውያን እንክብካቤ',
    'categories.gardening': 'የአትክልት ስራ',
    'categories.driver': 'ሹፌር (ቤተሰብ)',
    'categories.petCare': 'የቤት እንስሳት እንክብካቤ',
    'categories.generalHelper': 'አጠቃላይ ረዳት',
    'categories.viewAll': 'ሁሉንም ምድቦች ይመልከቱ',
    
    // Services
    'services.title': 'የእኛ አጠቃላይ አገልግሎቶች',
    'services.subtitle': 'በውጭ አገር እድሎችን ለሚፈልጉ የቤት ውስጥ ሰራተኞች ከመጀመሪያ እስከ መጨረሻ ድጋፍ እንሰጣለን፣ ደህንነታቸውን፣ ግልጽነትን እና የተሳካ ጉዞን እናረጋግጣለን',
    'services.licensed': 'ፈቃድ ያለው እና የተመሰከረ',
    'services.licensedDesc': 'በኢትዮጵያ መንግስት ሙሉ ፈቃድ ያለው እና ዓለም አቀፍ ማክበሪያ ምስክር ወረቀቶች ያሉት',
    'services.vetted': 'የተረጋገጡ አሰሪዎች',
    'services.vettedDesc': 'ሁሉም የአጋር አሰሪዎች ጥብቅ ማረጋገጫ እና የጀርባ ፍተሻ ያልፋሉ',
    'services.visa': 'ከመጀመሪያ እስከ መጨረሻ የቪዛ ሂደት',
    'services.visaDesc': 'ከመተግበሪያ እስከ መድረስ ሙሉ ቪዛ እና ሰነድ ድጋፍ',
    'services.transparent': 'ግልጽ የክፍያ መዋቅር',
    'services.transparentDesc': 'ምንም የተደበቁ ወጪዎች የሉም። የሁሉም ክፍያዎች እና የክፍያ መርሃ ግብሮች ግልጽ ክፍፍል',
    'services.training': 'ከመነሳት በፊት ስልጠና',
    'services.trainingDesc': 'ቋንቋ እና ባህላዊ ስልጠናን ጨምሮ አጠቃላይ የማስተዋወቂያ ፕሮግራሞች',
    'services.support': '24/7 ድጋፍ',
    'services.supportDesc': 'በጉዞዎ ወቅት እና በውጭ አገር ስራ ወቅት ቀጣይ ድጋፍ',
    
    // Metrics
    'metrics.title': 'የእኛ ትራክ ሪከርድ',
    'metrics.subtitle': 'ለእኛ ቁርጠኝነት እና በአለም አቀፍ ደረጃ ተሰጥኦን በማገናኘት ስኬት የሚናገሩ ቁጥሮች',
    'metrics.placed': 'በተሳካ ሁኔታ የተቀመጡ እጩዎች',
    'metrics.countries': 'የባህረ ሰላጤ አገሮች የተሰጡ',
    'metrics.visaRate': 'የቪዛ ስኬት መጠን',
    'metrics.employers': 'የተረጋገጡ አሰሪዎች',
    
    // About Us
    'about.title': 'ስለ ጆብ ራሃ',
    'about.subtitle': 'ከ2015 ጀምሮ የኢትዮጵያ ባለሙያዎችን ከተረጋገጡ ዓለም አቀፍ እድሎች ጋር በማገናኘት በሥነ ምግባራዊ የውጭ ስራ አገልግሎቶች መንገድ መሪ',
    'about.story': 'የእኛ ታሪክ',
    'about.mission': 'የእኛ ተልእኮ',
    'about.missionText': 'ለኢትዮጵያ ባለሙያዎች ህይወት የሚቀይሩ እድሎችን የሚፈጥሩ ሥነ ምግባራዊ፣ ግልጽ እና አጠቃላይ የውጭ ስራ አገልግሎቶችን መስጠት።',
    'about.vision': 'የእኛ እይታ',
    'about.visionText': 'የኢትዮጵያ ተሰጥኦን ከአለም አቀፍ እድሎች ጋር የሚያገናኝ በጣም የታመነ ድልድይ መሆን፣ ለሥነ ምግባራዊ የምልመላ ልምዶች ደረጃ ማስቀመጥ።',
    'about.values': 'የእኛ እሴቶች',
    'about.valuesText': 'ታማኝነት፣ ግልጽነት፣ የሰራተኛ ደህንነት፣ ሙያዊ ብቃት እና በአገልግሎት አቅርቦታችን ውስጥ ቀጣይ ፈጠራ።',
    'about.journey': 'የእኛ ጉዞ',
    'about.certifications': 'ፈቃዶች እና ምስክር ወረቀቶች',
    
    // Contact
    'contact.title': 'አግኙን',
    'contact.subtitle': 'ከባለሙያዎቻችን ቡድን ጋር ይገናኙ። ጥያቄዎችዎን ለመመለስ እና በዓለም አቀፍ የስራ ጉዞዎ ውስጥ ለመምራት እዚህ ነን።',
    'contact.sendMessage': 'መልእክት ይላኩልን',
    'contact.fullName': 'ሙሉ ስም',
    'contact.email': 'የኢሜይል አድራሻ',
    'contact.phone': 'የስልክ ቁጥር',
    'contact.inquiryType': 'የጥያቄ አይነት',
    'contact.subject': 'ርዕስ',
    'contact.message': 'መልእክት',
    'contact.sendBtn': 'መልእክት ላክ',
    'contact.quickResponse': 'ፈጣን ምላሽ፡ በስራ ቀናት ውስጥ በ24 ሰዓት ውስጥ ለጥያቄዎች ምላሽ እንሰጣለን።',
    'contact.needHelp': 'ፈጣን እርዳታ ይፈልጋሉ?',
    'contact.callNow': 'አሁን ይደውሉ',
    'contact.whatsappChat': 'ዋትስአፕ ውይይት',
    'contact.available247': '24/7 ይገኛል',
    
    // Team
    'team.title': 'የባለሙያዎቻችንን ቡድን ይወቁ',
    'team.subtitle': 'ልምድ ያላቸው ባለሙያዎቻችን የዓለም አቀፍ የስራ ጉዞዎን ለማለስለስ፣ ለማሳካት እና ለማስጠበቅ ቁርጠኞች ናቸው',
    
    // Slideshow
    'slideshow.title': 'የእኛ የስኬት ታሪኮች',
    'slideshow.subtitle': 'በራሃ የስራ ኤጀንሲ በኩል አጥጋቢ ሙያዎችን ያገኙ ቁርጠኛ ግለሰቦችን ማክበር።',
    
    // Navigation Sections
    'navigation.title': 'ወደ ውጭ አገር እድሎች የእርስዎ መግቢያ',
    'navigation.subtitle': 'በባኒኩፔ ውስጥ ዋና የቤት ውስጥ የስራ ኤጀንሲ እንደመሆናችን፣ ታታሪ ግለሰቦችን በባህረ ሰላጤ ውስጥ ካሉ የታመኑ አሰሪዎች ጋር እናገናኛለን።',
    'navigation.safeJobs': 'ደህንነታቸው የተጠበቀ እና የተረጋገጡ ስራዎች',
    'navigation.safeJobsDesc': 'ደህንነትዎ የእኛ ቅድሚያ ነው። በደህንነት የተጠበቀ እና አክባሪ የስራ አካባቢ ውስጥ እንዲቀመጡ ለማረጋገጥ እያንዳንዱን አሰሪ በግል እንመረምራለን።',
    'navigation.completeSupport': 'ሙሉ ድጋፍ እና መመሪያ',
    'navigation.completeSupportDesc': 'ሁሉንም ነገር ለእርስዎ እንሰራለን። ቡድናችን በወረቀት ስራ፣ በቪዛ ማመልከቻዎች እና በስልጠና ይረዳል፣ ወደ ውጭ አገር ሽግግርዎን ለስላሳ ያደርገዋል።',
    'navigation.gulfPlacements': 'የባህረ ሰላጤ አገሮች ምደባዎች',
    'navigation.gulfPlacementsDesc': 'ሳውዲ አረቢያ፣ ዩኤኢ፣ ኳታር፣ ኩዌት፣ ኦማን እና ባህሬንን ጨምሮ በባህረ ሰላጤ ውስጥ እድሎችን በማቅረብ ላይ ልዩ ነን።',
    'navigation.successStories': 'እውነተኛ የስኬት ታሪኮች',
    'navigation.successStoriesDesc': 'በእኛ ቁርጠኛ የምደባ አገልግሎቶች በኩል ለቤተሰቦቻቸው የተሻለ ህይወት የገነቡ ከክልላችን ስላሉ ብዙ ሰዎች ይወቁ።',
    
    // Testimonials
    'testimonials.title': 'የስኬት ታሪኮች',
    'testimonials.subtitle': 'በተሳካ ሁኔታ ከተቀመጡ እጩዎቻችን እና ረክተኛ የአሰሪ አጋሮች ይስሙ',
    
    // Common
    'common.loading': 'በመጫን ላይ...',
    'common.error': 'ስህተት',
    'common.success': 'ስኬት',
    'common.save': 'አስቀምጥ',
    'common.cancel': 'ሰርዝ',
    'common.submit': 'አስገባ',
    'common.close': 'ዝጋ',
    'common.edit': 'አርም',
    'common.delete': 'ሰርዝ',
    'common.view': 'ይመልከቱ',
    'common.apply': 'ይመዝገቡ',
    'common.contact': 'አግኙን',
    'common.more': 'ተጨማሪ',
    'common.less': 'ያነሰ',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};