import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import InteractiveDemo from './components/InteractiveDemo';
import ProblemStatement from './components/ProblemStatement';
import ProductExperience from './components/ProductExperience';
import DeepDives from './components/DeepDives';
import BeforeAfter from './components/BeforeAfter';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <InteractiveDemo />
        <ProblemStatement />
        <ProductExperience />
        <DeepDives />
        <BeforeAfter />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
