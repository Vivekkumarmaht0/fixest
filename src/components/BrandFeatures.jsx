import React from 'react';
import { Zap, ShieldCheck, Truck, IndianRupee, Lock } from 'lucide-react';

const BrandFeatures = () => {
    const features = [
        { title: "Same-Day Service", icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> },
        { title: "Verified Techs", icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> },
        { title: "Pickup & Drop", icon: <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> },
        { title: "Fair Pricing", icon: <IndianRupee className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> },
        { title: "Device Safety", icon: <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> },
    ];

    return (
        <section className="py-6 md:py-8 bg-white border-y border-gray-100 font-sans shadow-sm z-10 relative overflow-hidden">
            <style>
                {`
                    @keyframes mobile-marquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-mobile-marquee {
                        animation: mobile-marquee 15s linear infinite;
                    }
                    .pause-on-hover:hover {
                        animation-play-state: paused;
                    }
                    @media (min-width: 768px) {
                        .animate-mobile-marquee {
                            animation: none !important;
                            transform: none !important;
                        }
                    }
                `}
            </style>
            
            <div className="max-w-7xl mx-auto px-0 md:px-6">
                <div className="overflow-hidden relative w-full flex">
                    {/* The animated wrapper */}
                    <div className="flex w-max animate-mobile-marquee pause-on-hover md:w-full">
                        
                        {/* Group 1 (Always visible, expands on desktop) */}
                        <div className="flex gap-8 px-4 md:px-0 md:gap-8 md:flex-wrap md:justify-center lg:justify-between md:w-full">
                            {features.map((feature, index) => (
                                <div key={`g1-${index}`} className="flex items-center gap-3 group flex-shrink-0">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
                                        {feature.icon}
                                    </div>
                                    <span className="font-bold text-gray-800 text-sm sm:text-base whitespace-nowrap">
                                        {feature.title}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Group 2 (Visible ONLY on mobile for seamless looping) */}
                        <div className="flex gap-8 px-4 md:hidden">
                            {features.map((feature, index) => (
                                <div key={`g2-${index}`} className="flex items-center gap-3 group flex-shrink-0">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
                                        {feature.icon}
                                    </div>
                                    <span className="font-bold text-gray-800 text-sm sm:text-base whitespace-nowrap">
                                        {feature.title}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandFeatures;
