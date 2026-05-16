import React, { useState } from 'react';
import { MapPin, CheckCircle2, XCircle, Search, ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../lib/api';

const PincodeChecker = () => {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'available' | 'unavailable'

  const [pinError, setPinError] = useState('');

  const handleCheck = async (e) => {
    e.preventDefault();
    if (pincode.length !== 6) return;

    setStatus('loading');
    setPinError('');

    try {
      const res = await fetch(apiUrl('/api/v1/pincodes/check'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ pincode }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          json?.error?.message ||
          (res.status === 429 ? 'Too many checks. Please wait a moment.' : 'Could not verify pincode.');
        throw new Error(msg);
      }
      setStatus(json?.data?.available ? 'available' : 'unavailable');
    } catch (err) {
      console.error('Pincode check error:', err);
      setPinError(err?.message || 'Network error. Try again.');
      setStatus('idle');
    }
  };

  return (
    <section className="relative py-28 px-6 bg-white overflow-hidden" id="availability">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-full h-full max-w-7xl pointer-events-none z-0 left-1/2 -translate-x-1/2">
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-emerald-400/10 rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-emerald-100 shadow-sm">
          <MapPin className="w-3.5 h-3.5" /> Service Availability
        </div>

        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
          Check if we serve <span className="text-primary bg-clip-text text-gradient-to-r from-primary to-secondary">your area</span>
        </h2>

        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Enter your 6-digit pincode to instantly verify if our expert technicians can reach your doorstep today.
        </p>

        <div className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] border border-white/80 shadow-[0_20px_60px_-15px_rgba(16,185,129,0.1)] max-w-2xl mx-auto relative z-20">
          <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-4 relative">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <MapPin className="h-6 w-6 text-slate-400 group-focus-within:text-emerald-500 transition-colors duration-300" />
              </div>
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, ''); // Allow only numbers
                  setPincode(val);
                  setStatus('idle');
                  setPinError('');
                }}
                placeholder="Enter 6-digit Pincode"
                className="w-full bg-white text-slate-900 pl-14 pr-6 py-5 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 focus:outline-none font-bold placeholder:font-medium placeholder:text-slate-400 text-xl transition-all shadow-sm"
                required
              />
            </div>
            <button
              type="submit"
              disabled={pincode.length !== 6 || status === 'loading'}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-emerald-400/50 disabled:to-teal-500/50 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 flex items-center justify-center gap-3 whitespace-nowrap active:scale-[0.98]"
            >
              {status === 'loading' ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Verify <Search className="w-6 h-6" />
                </>
              )}
            </button>
          </form>

          {/* Status Messages */}
          <div className="mt-8 min-h-[60px] flex items-center justify-center transition-all duration-300">
            {status === 'idle' && (
              <p className="text-slate-400 font-medium text-base">Currently serving select areas with fast, reliable repairs.</p>
            )}
            {status === 'available' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 text-emerald-800 w-full flex items-center justify-center gap-3 text-lg font-bold bg-emerald-50/80 px-6 py-4 rounded-2xl border border-emerald-200 backdrop-blur-sm">
                <CheckCircle2 className="w-7 h-7 text-emerald-500 flex-shrink-0" />
                Great news! We provide doorstep service in your area.
              </div>
            )}
            {status === 'unavailable' && (
              <div className="animate-in fade-in slide-in-from-bottom-2 text-red-800 w-full flex items-center justify-center gap-3 text-lg font-bold bg-red-50/80 px-6 py-4 rounded-2xl border border-red-200 backdrop-blur-sm">
                <XCircle className="w-7 h-7 text-red-500 flex-shrink-0" />
                Sorry, we don't serve this pincode currently.
              </div>
            )}
            {pinError && (
              <div className="animate-in fade-in slide-in-from-bottom-2 text-amber-900 w-full flex items-center justify-center gap-3 text-base font-semibold bg-amber-50 px-6 py-4 rounded-2xl border border-amber-200" role="alert">
                {pinError}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-5 relative z-10">
          <Link to="/book" className="w-full sm:w-auto px-10 py-4 bg-primary hover:bg-primary/90 text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3 group border border-primary">
            Book Repair Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="https://wa.me/918106720759?text=Hi%20Fixest%2C%20I%20need%20a%20repair.%0A%0ADevice%20Type%3A%20%0AIssue%3A%20%0ALocation%3A%20" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#25D366] to-[#1DA851] hover:from-[#20B958] hover:to-[#199446] text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/20 hover:-translate-y-1 flex items-center justify-center gap-3 border border-[#25D366]/50">
            <MessageCircle className="w-6 h-6" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default PincodeChecker;
