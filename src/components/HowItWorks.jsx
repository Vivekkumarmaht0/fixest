import React from 'react';
import { MousePointerClick, Truck, Wrench, ShieldCheck } from 'lucide-react';

const steps = [
    {
        icon: <MousePointerClick className="w-8 h-8 text-white" />,
        title: 'Book Online',
        description: 'Tell us your device issue and select a convenient time for repair.',
        gradient: 'from-blue-500 to-indigo-600',
    },
    {
        icon: <Truck className="w-8 h-8 text-white" />,
        title: 'Pickup Scheduled',
        description: 'Our certified expert arrives at your doorstep to pick up the device.',
        gradient: 'from-emerald-400 to-teal-600',
    },
    {
        icon: <Wrench className="w-8 h-8 text-white" />,
        title: 'Expert Repair',
        description: 'Device repaired securely at our workshop with top quality parts.',
        gradient: 'from-blue-500 to-indigo-600',
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-white" />,
        title: 'Safe Return & Pay',
        description: 'We deliver it back to you. Pay safely only after satisfaction.',
        gradient: 'from-emerald-400 to-teal-600',
    }
];

const HowItWorks = () => {
    return (
        <section className="relative py-28 px-6 bg-slate-50 overflow-hidden" id="how-it-works">
            {/* Background Decorations */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] opacity-60"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[100px] opacity-60"></div>
            </div>

            <div className="relative max-w-7xl mx-auto z-10">
                <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white text-emerald-600 font-bold text-xs tracking-widest uppercase mb-6 shadow-sm text-primary">
                        The Process
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                        How It <span className="text-primary bg-clip-text bg-gradient-to-r from-primary to-secondary">Works</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Our seamless process ensures your complete peace of mind from booking to safe return and payment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop Only) */}
                    <div className="hidden lg:block absolute top-[4.5rem] left-[12%] right-[12%] h-[3px] bg-gradient-to-r from-blue-100 via-emerald-100 to-blue-100 z-0 rounded-full"></div>

                    {steps.map((step, index) => (
                        <div
                            key={index}
                            style={{ animationDelay: `${index * 150}ms` }}
                            className="group relative z-10 flex flex-col items-center bg-white/60 backdrop-blur-md p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-3 transition-all duration-500 border border-white/80 animate-in fade-in slide-in-from-bottom-12 fill-mode-both"
                        >
                            {/* Giant Watermark Number */}
                            <div className="absolute -top-6 -right-2 text-[120px] font-black text-slate-100 opacity-50 z-0 pointer-events-none select-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-4">
                                {index + 1}
                            </div>

                            <div className="relative z-10 w-20 h-20 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-md p-1 group-hover:scale-110 transition-transform duration-500">
                                <div className={`w-full h-full rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-inner`}>
                                    {step.icon}
                                </div>
                            </div>
                            
                            <h3 className="relative z-10 text-2xl font-black text-slate-900 mb-4 text-center group-hover:text-blue-600 transition-colors">
                                {step.title}
                            </h3>
                            
                            <p className="relative z-10 text-slate-600 text-center leading-relaxed font-medium">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
