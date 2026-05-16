import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import TermsOfService from '../components/TermsOfService';

export default function TermsOfServicePage() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-light flex flex-col font-sans">
      <Navbar isSimple={true} />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="h-2 w-full bg-gradient-to-r from-secondary to-primary" />
          <div className="p-8 sm:p-12">
            <h1 className="text-4xl font-black text-textHead mb-8">Terms of Service</h1>
            <TermsOfService />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
