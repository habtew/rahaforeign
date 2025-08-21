import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, Globe, Shield, Award, TrendingUp, MapPin, Clock, Star, CheckCircle } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import JobSearchBar from '../components/JobSearchBar';
import FeaturedCategories from '../components/FeaturedCategories';
import FeaturedJobs from '../components/FeaturedJobs';  
import OurServices from '../components/OurServices';
import NavigationSections from '../components/NavigationSections';
import ImageSlideshow from '../components/ImageSlideshow';
import TestimonialsSlider from '../components/TestimonialsSlider';
import KeyMetrics from '../components/KeyMetrics';
import TeamMembers from '../components/TeamMembers';
import NewsletterSignup from '../components/NewsletterSignup';

const Homepage = () => {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      
      <FeaturedCategories />   
         
      <ImageSlideshow />
      <OurServices />
      <NavigationSections />
      <KeyMetrics />
      <TestimonialsSlider />
      <TeamMembers />
    </div>
  );
};

export default Homepage;