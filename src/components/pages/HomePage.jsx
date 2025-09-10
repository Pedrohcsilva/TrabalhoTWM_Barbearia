import React from 'react';
import { 
  HeroSection, 
  FeaturesSection, 
  TestimonialsSection 
} from '../sections';

const HomePage = ({ setActiveTab }) => {
  return (
    <div className="home-page">
      <HeroSection setActiveTab={setActiveTab} />
      <FeaturesSection />
      <TestimonialsSection />
    </div>
  );
};

export default HomePage;