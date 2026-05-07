import React from 'react';
import Hero from '../components/home/Hero';
import ToolsGrid from '../components/home/ToolsGrid';
import FeaturesSection from '../components/home/FeaturesSection';
import BackgroundOrbs from '../components/home/BackgroundOrbs';

const Home = () => {
  return (
    <div className="relative">
      <BackgroundOrbs />
      <Hero />
      <div className="relative z-10">
        <ToolsGrid />
      </div>
      <FeaturesSection />
    </div>
  );
};

export default Home;
