import React, { useState } from 'react';
import { ShieldCheck, Wrench, IndianRupee, Clock, Zap, ChevronDown, ChevronUp, CheckCircle2, XCircle } from 'lucide-react';

const reasons = [
    {
        icon: <ShieldCheck className="w-5 h-5 text-secondary" />,
        title: 'Verified Technicians',
        text: 'Background-checked, certified professionals you can trust.'
    },
    {
        icon: <Wrench className="w-5 h-5 text-secondary" />,
        title: 'Genuine Spare Parts',
        text: 'We only use OEM & high-quality parts for long-lasting repairs.'
    },
    {
        icon: <IndianRupee className="w-5 h-5 text-secondary" />,
        title: 'Transparent Pricing',
        text: 'No hidden fees. Know the cost before the repair begins.'
    },
    {
        icon: <ShieldCheck className="w-5 h-5 text-secondary" />,
        title: '15-Days Warranty',
        text: 'Peace of mind with a solid post-repair service guarantee.'
    },
    {
        icon: <Zap className="w-5 h-5 text-secondary" />,
        title: 'Fast Response Time',
        text: 'Same-day visits and under time slot resolution.'
    }
];

const WhyChooseUs = () => {
    const [showDifference, setShowDifference] = useState(false);

    return (
        <section className="py-20 px-6 bg-light" id="features">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                {/* Left Side: Image */}
                <div className="w-full lg:w-1/2 relative group">
                    {/* Decorative background shape */}
                    <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-2xl opacity-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500"></div>

                    <img
                        src="https://images.unsplash.com/photo-1588508065123-287b28e013da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Technician repairing a circuit board"
                        className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-lg border border-white"
                    />

                    <div className="absolute top-1/2 -right-6 lg:-right-12 transform -translate-y-1/2 bg-white px-6 py-4 rounded-xl shadow-xl z-20 hidden sm:flex items-center gap-4">
                        <div className="bg-emerald-100 p-3 rounded-full">
                            <Clock className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-black text-gray-900">24/7</p>
                            <p className="text-sm font-medium text-gray-500">Support Available</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Content */}
                <div className="w-full lg:w-1/2">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-textHead mb-6">
                        Why Choose Our <span className="text-primary">Service?</span>
                    </h2>
                    <p className="text-lg text-textBody mb-10">
                        We don't just fix devices; we deliver a premium, hassle-free experience right at your doorstep. Here is why thousands trust us.
                    </p>

                    <div className="space-y-6">
                        {reasons.map((reason, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="mt-1 bg-white p-2 rounded-full shadow-sm border border-borderLight flex-shrink-0">
                                    {reason.icon}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-textHead">{reason.title}</h4>
                                    <p className="text-textBody">{reason.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => setShowDifference(!showDifference)}
                        className="mt-10 px-8 py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-xl transition-all duration-300 shadow-lg flex items-center gap-2 group"
                    >
                        Discover the Difference
                        {showDifference ? (
                            <ChevronUp className="w-5 h-5 transition-transform" />
                        ) : (
                            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        )}
                    </button>
                </div>

            </div>

            {/* Comparison Table Section (expandable) */}
            <div className={`max-w-4xl mx-auto overflow-hidden transition-all duration-700 ease-in-out ${showDifference ? 'max-h-[1000px] mt-16 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-3 bg-gray-50 p-6 border-b border-gray-100 items-center">
                        <div className="font-bold text-gray-400 uppercase tracking-wide text-xs sm:text-sm">Features</div>
                        <div className="font-black text-primary text-center text-lg md:text-xl flex flex-col items-center">
                            <span>Fix<span className="text-secondary leading-none">est</span></span>
                        </div>
                        <div className="font-bold text-gray-500 text-center text-sm">Local Shops</div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {/* Row 1 */}
                        <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-gray-50 transition-colors">
                            <div className="font-semibold text-gray-700 text-sm sm:text-base">Technicians</div>
                            <div className="flex justify-center text-emerald-500 font-bold items-center gap-1.5 sm:gap-2 text-sm sm:text-base"><CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> Certified</div>
                            <div className="flex justify-center text-red-400 font-medium items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"><XCircle className="w-4 h-4" /> Unverified</div>
                        </div>
                        {/* Row 2 */}
                        <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-gray-50 transition-colors">
                            <div className="font-semibold text-gray-700 text-sm sm:text-base">Spare Parts</div>
                            <div className="flex justify-center text-emerald-500 font-bold items-center gap-1.5 sm:gap-2 text-sm sm:text-base"><CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> 100% Genuine</div>
                            <div className="flex justify-center text-red-400 font-medium items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"><XCircle className="w-4 h-4" /> Counterfeit Risk</div>
                        </div>
                        {/* Row 3 */}
                        <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-gray-50 transition-colors">
                            <div className="font-semibold text-gray-700 text-sm sm:text-base">Pricing</div>
                            <div className="flex justify-center text-emerald-500 font-bold items-center gap-1.5 sm:gap-2 text-sm sm:text-base"><CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> Upfront</div>
                            <div className="flex justify-center text-red-400 font-medium items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"><XCircle className="w-4 h-4" /> Hidden Costs</div>
                        </div>
                        {/* Row 4 */}
                        <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-gray-50 transition-colors">
                            <div className="font-semibold text-gray-700 text-sm sm:text-base">Warranty</div>
                            <div className="flex justify-center text-emerald-500 font-bold items-center gap-1.5 sm:gap-2 text-sm sm:text-base"><CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> 7-Day Guarantee</div>
                            <div className="flex justify-center text-red-400 font-medium items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"><XCircle className="w-4 h-4" /> None</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
