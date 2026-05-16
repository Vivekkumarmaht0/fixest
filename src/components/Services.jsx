import React from 'react';
import { Smartphone, Laptop, Watch, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const serviceList = [
    {
        id: 'smartphone',
        icon: <Smartphone className="w-8 h-8 text-white" />,
        title: 'Smartphone Repair',
        description: 'Cracked screens, dead batteries, or software issues? We fix all major phone models quickly at your doorstep.',
        gradient: 'from-blue-500 to-indigo-600',
        glow: 'group-hover:shadow-blue-500/25',
        comingSoon: false,
        features: ['Screen Replacement', 'Battery Swap', 'Water Damage', 'Charging Port Repair', 'Many More']
    },
    {
        id: 'laptop',
        icon: <Laptop className="w-8 h-8 text-white" />,
        title: 'Laptop Repair',
        description: 'From keyboard and screen replacements to complex motherboard repairs, our certified IT techs handle it all.',
        gradient: 'from-emerald-400 to-teal-600',
        glow: 'group-hover:shadow-emerald-500/25',
        comingSoon: false,
        features: ['Motherboard Repair', 'Screen Fix', 'Keyboard Replacement', 'Software Issues', 'Many More']
    },
    {
        id: 'watch',    
        icon: <Watch className="w-8 h-8 text-slate-700" />,
        title: 'Smartwatch Repair',
        description: 'Screen replacements and battery fixes for Apple, Samsung, and other major smartwatch brands are launching very soon!',
        gradient: 'from-slate-200 to-slate-300',
        glow: '',
        comingSoon: true,
        features: ['Screen Repair', 'Battery Swap', 'Diagnostics']
    }
];

const Services = () => {
    const navigate = useNavigate();

    const handleServiceClick = (comingSoon) => {
        if (!comingSoon) {
            navigate('/book');
        }
    };

    return (
        <section className="relative py-28 px-6 bg-slate-50 overflow-hidden" id="services">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
                <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] opacity-60"></div>
                <div className="absolute top-1/2 -right-32 w-[500px] h-[500px] bg-emerald-400/20 rounded-full blur-[100px] opacity-60"></div>
            </div>

            <div className="relative max-w-7xl mx-auto z-10">
                <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white text-blue-700 font-bold text-xs tracking-widest uppercase mb-6 shadow-sm border border-blue-100">
                        Our Expertise
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                        Premium <span className="text-primary
                        ">Repair Services</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Expert doorstep repair for your essential devices. Certified technicians, genuine parts, and lightning-fast turnaround times.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 max-w-6xl mx-auto">
                    {serviceList.map((service, index) => (
                        <div
                            key={index}
                            onClick={() => handleServiceClick(service.comingSoon)}
                            style={{ animationDelay: `${index * 150}ms` }}
                            className={`group relative rounded-3xl transition-all duration-500 flex flex-col h-full animate-in fade-in slide-in-from-bottom-12 fill-mode-both ${
                                service.comingSoon
                                    ? 'bg-slate-200 cursor-not-allowed opacity-80 grayscale'
                                    : `bg-white shadow-xl hover:shadow-2xl hover:-translate-y-3 cursor-pointer ${service.glow}`
                            }`}
                        >
                            {/* Inner Card Container */}
                            <div className="p-8 h-full flex flex-col relative overflow-hidden rounded-3xl border border-white/60 bg-white/40 backdrop-blur-sm">
                                
                                {/* Background gradient accent top-right */}
                                {!service.comingSoon && (
                                    <div className={`absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br ${service.gradient} opacity-5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
                                )}

                                {service.comingSoon && (
                                    <div className="absolute top-6 right-6 bg-slate-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider z-10 shadow-md">
                                        Coming Soon
                                    </div>
                                )}

                                <div className="flex items-center justify-between mb-8 z-10">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg ${!service.comingSoon && 'group-hover:scale-110 group-hover:rotate-3'} transition-all duration-500`}>
                                        {service.icon}
                                    </div>
                                </div>

                                <h3 className={`text-2xl font-black mb-4 transition-colors z-10 ${service.comingSoon ? 'text-slate-500' : 'text-slate-900 group-hover:text-blue-700'}`}>
                                    {service.title}
                                </h3>
                                
                                <p className={`flex-grow text-base leading-relaxed z-10 ${service.comingSoon ? 'text-slate-400' : 'text-slate-600'}`}>
                                    {service.description}
                                </p>

                                {/* Features List */}
                                <div className="mt-8 mb-8 space-y-3 z-10">
                                    {service.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-center text-sm font-semibold text-slate-700">
                                            <ShieldCheck className={`w-4 h-4 mr-3 flex-shrink-0 ${service.comingSoon ? 'text-slate-400' : 'text-blue-500'}`} />
                                            <span className={service.comingSoon ? 'text-slate-400' : ''}>{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {!service.comingSoon && (
                                    <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between z-10">
                                        <span className="font-bold text-blue-600 group-hover:text-indigo-600 transition-colors">Book Now</span>
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white text-blue-600 transition-all duration-300 shadow-sm group-hover:shadow-md">
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
