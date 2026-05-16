import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, X, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const FloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show 'Book Now' tooltip every 3 seconds briefly
    const interval = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000); // Hide after 2 seconds
    }, 5000); // Total cycle: 3s hidden, 2s visible = 5s

    // Initial popup
    setTimeout(() => setShowTooltip(true), 2000);
    setTimeout(() => setShowTooltip(false), 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">

      {/* Menu Options */}
      <div
        className={`flex flex-col gap-3 transition-all duration-300 origin-bottom ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-8 pointer-events-none'
          }`}
      >
        {/* Call Us Option */}
        <a
          href="tel:+918106720759"
          className="flex items-center justify-between w-full gap-4 bg-white pl-5 pr-2 py-2 rounded-full shadow-lg hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 border border-gray-100 group"
        >
          <span className="text-sm font-bold text-gray-700">Call Us</span>
          <div className="bg-primary text-white p-2.5 rounded-full shadow-md">
            <Phone className="w-5 h-5 fill-current" />
          </div>
        </a>

        {/* WhatsApp Option */}
        <a
          href="https://wa.me/918106720759?text=Hi%20Fixest%2C%20I%20need%20a%20repair.%0A%0ADevice%20Type%3A%20%0AIssue%3A%20%0ALocation%3A%20"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between w-full gap-4 bg-white pl-5 pr-2 py-2 rounded-full shadow-lg hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 border border-gray-100 group"
        >
          <span className="text-sm font-bold text-gray-700">WhatsApp</span>
          <div className="bg-[#25D366] text-white p-2.5 rounded-full shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.614-.087-.112-.708-.94-.708-1.793s.448-1.273.606-1.446c.158-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.066.376-.05.425-.516.541-.692c.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 3.825 0 6.938 3.112 6.938 6.937 0 3.825-3.113 6.938-6.938 6.938z" />
            </svg>
          </div>
        </a>

        {/* Book Now Option */}
        <Link
          to="/book"
          className="flex items-center justify-between w-full gap-4 bg-white pl-5 pr-2 py-2 rounded-full shadow-lg hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 border border-gray-100 group"
        >
          <span className="text-sm font-bold text-gray-700">Book Now</span>
          <div className="bg-secondary text-white p-2.5 rounded-full shadow-md">
            <Calendar className="w-5 h-5" />
          </div>
        </Link>
      </div>

      {/* Main Button */}
      <div className="relative">
        {/* Animated Book Now Tooltip */}
        <div
          className={`absolute right-full top-1/2 -translate-y-1/2 mr-5 bg-primary text-white font-bold px-4 py-2.5 rounded-2xl shadow-xl border border-blue-800 whitespace-nowrap transition-all duration-500 pointer-events-none ${showTooltip && !isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
        >
          <div className="absolute top-1/2 right-[-6px] -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-primary"></div>
          Book Now 👋
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-[60px] h-[60px] rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 z-50 relative ${isOpen ? 'bg-gray-800 text-white rotate-90' : 'bg-primary text-white hover:bg-primary-hover shadow-blue-500/40 rotate-0'
            }`}
          aria-label="Contact Options"
        >
          {isOpen ? <X className="w-8 h-8 -rotate-90 transition-transform duration-300" /> : <MessageCircle className="w-7 h-7" />}
        </button>
      </div>

    </div>
  );
};

export default FloatingButton;
