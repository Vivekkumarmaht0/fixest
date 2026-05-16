import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import BrandFeatures from '../components/BrandFeatures';
import PincodeChecker from '../components/PincodeChecker';
import HowItWorks from '../components/HowItWorks';
import Services from '../components/Services';
import PricingSection from '../components/PricingSection';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import FloatingButton from '../components/FloatingButton';

function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial page load / refresh
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Splash Loader */}
      <div
        className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="scale-110 mb-2">
          <Logo />
        </div>
        <div className="mt-8 flex items-center gap-3">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce shadow-md"></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce shadow-md" style={{ animationDelay: '0.15s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce shadow-md" style={{ animationDelay: '0.3s' }}></div>
        </div>
      </div>

      <div className={`font-sans antialiased bg-light overflow-x-hidden transition-opacity duration-1000 ${isLoading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>

        {/* Navigation Bar */}
        <Navbar />

        <main>
          {/* Sections */}
          <HeroSection />
          <BrandFeatures />
          <Services />
          <PincodeChecker />
          <HowItWorks />
          <PricingSection />
          <Testimonials />

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-blue-900 to-primary py-24 px-6 relative overflow-hidden">
            {/* Abstract background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary opacity-20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary opacity-50 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                Need Repair Now?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Our technicians are ready to visit your home and fix your device instantly. Get your device working like new today.
              </p>
              <Link to="/book" className="inline-block px-10 py-5 bg-secondary hover:bg-secondary-hover text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-2">
                Book Your Technician Today
              </Link>
            </div>
          </section>
        </main>

        <Footer />

        <FloatingButton />
      </div>
    </>
  );
}

export default Home;
