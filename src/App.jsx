import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollToTop from './components/ScrollToTop';
import StatsStrip from './components/StatsStrip';
import QuoteForm from './components/QuoteForm'; // Keeping detailed form for later
import Features from './components/Features';
import Services from './components/Services';
import OperatingHours from './components/OperatingHours';
import Contact from './components/Contact';
import TrustCertifications from './components/TrustCertifications';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      
      {/* Premium Water-like Background Wrapper */}
      <div className="water-mesh-bg relative">
        {/* Subtle distortion overlay */}
        <div className="distorted-pattern absolute inset-0 z-0"></div>
        
        <div className="relative z-10">
          <StatsStrip />
          <Features />
          <Services />
          
          <div className="py-14 md:py-20 lg:py-28 border-y border-gray-100/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                <div className="lg:col-span-7">
                  <QuoteForm />
                </div>
                <div className="lg:col-span-5">
                  <OperatingHours />
                </div>
              </div>
            </div>
          </div>
          
          <TrustCertifications />
        </div>
      </div>

      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
