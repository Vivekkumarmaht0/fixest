import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ChevronLeft, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar({ isSimple = false }) {
  const navigate = useNavigate();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isSimple) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
        setIsMobileMenuOpen(false); // Close mobile menu on scroll down
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isSimple]);

  if (isSimple) {
    return (
      <nav className="w-full bg-white/80 backdrop-blur-xl border-b border-gray-100/50 py-4 px-6 fixed top-0 z-50 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <Link to="#" onClick={(e) => { e.preventDefault(); navigate(-1); }} className="flex items-center gap-2 text-textBody hover:text-primary font-medium transition-all duration-300 bg-white hover:bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl shadow-sm hover:shadow hover:-translate-y-0.5">
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300 transform top-0 left-0 right-0 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between transition-all duration-300">
        <Logo />

        <div className="hidden md:flex items-center xl:gap-8 gap-6 font-medium text-textBody">
          {[
            { label: 'Services', href: '#services' },
            { label: 'Availability', href: '#availability' },
            { label: 'How it Works', href: '#how-it-works' },
            { label: 'Pricing', href: '#pricing' },
            { label: 'Reviews', href: '#testimonials' }
          ].map((item) => (
            <a key={item.label} href={item.href} className="relative group/link text-textBody hover:text-primary transition-colors py-2">
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300 group-hover/link:w-full opacity-80"></span>
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/book" className="bg-primary hover:bg-primary-hover text-white px-7 py-2.5 rounded-xl font-bold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 inline-block text-center">
            Book Now
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-textHead hover:text-primary transition-colors focus:outline-none rounded-xl"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-[80px] left-0 w-full bg-white border-b border-gray-100 shadow-2xl transition-all duration-200 ease-in-out origin-top ${isMobileMenuOpen ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible pointer-events-none'}`}>
        <div className="p-6 overflow-y-auto">
          <ul className="flex flex-col space-y-1 font-semibold text-textHead w-full">
            {[
              { label: 'Services', href: '#services' },
              { label: 'Availability', href: '#availability' },
              { label: 'How it Works', href: '#how-it-works' },
              { label: 'Pricing', href: '#pricing' },
              { label: 'Reviews', href: '#testimonials' }
            ].map(item => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block w-full py-3.5 px-4 rounded-xl hover:bg-primary/5 hover:text-primary transition-all active:scale-[0.98]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-6 border-t border-gray-100 w-full">
            <Link to="/book" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] text-center w-full">
              Book Your Repair Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
