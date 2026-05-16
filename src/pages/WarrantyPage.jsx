import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Warranty from '../components/Warranty';

export default function WarrantyPage() {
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
            <h1 className="text-4xl font-black text-textHead mb-8">Warranty Policy</h1>
            <Warranty />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
