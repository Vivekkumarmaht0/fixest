import { ArrowRight, MessageCircle, Star, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center bg-slate-50 overflow-hidden font-sans">
            {/* Soft Gradient Mesh Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/40 blur-[120px] mix-blend-multiply"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-indigo-200/40 blur-[120px] mix-blend-multiply"></div>
                <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-cyan-200/40 blur-[120px] mix-blend-multiply"></div>
                {/* Subtle Dot Pattern Overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 pb-32 pt-36 flex flex-col md:flex-row items-center gap-16">

                {/* Left Side: Content */}
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100 fill-mode-both">
                        Professional <br />
                        Tech Repair <br />
                        <span className="text-primary">
                            At Your Doorstep.
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 fill-mode-both leading-relaxed">
                        Mobile & Laptop repair made easy, reliable and hassle-free.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300 fill-mode-both">
                        <Link to="/book" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-[0_8px_30px_rgb(59,130,246,0.3)] hover:-translate-y-1 flex items-center justify-center gap-2">
                            Book a Repair
                        </Link>
                        <a href="#pricing" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-slate-800 border-2 border-gray-100 hover:border-gray-300 text-lg font-bold rounded-2xl transition-all duration-300 shadow-sm flex items-center justify-center gap-2">
                            Check Pricing
                        </a>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 text-sm font-medium animate-in fade-in slide-in-from-bottom-5 duration-700 delay-500 fill-mode-both">
                        <span className="text-slate-500 text-center sm:text-left leading-tight">
                            Trusted by<br className="hidden sm:block" />Customers
                        </span>
                        <div className="flex -space-x-3">
                            <img className="w-10 h-10 rounded-full border-2 border-slate-50 relative z-10" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" />
                            <img className="w-10 h-10 rounded-full border-2 border-slate-50 relative z-20" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Customer" />
                            <img className="w-10 h-10 rounded-full border-2 border-slate-50 relative z-30" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Customer" />
                            <img className="w-10 h-10 rounded-full border-2 border-slate-50 relative z-40" src="https://randomuser.me/api/portraits/men/46.jpg" alt="Customer" />
                        </div>
                        <div className="flex flex-col items-center sm:items-start ml-2">
                            <div className="flex text-amber-400 gap-1 mb-0.5">
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                            </div>
                            <span className="font-bold text-slate-800 text-base">4.9/5</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Dynamic Visual Composite */}
                <div className="flex-1 relative hidden lg:block animate-in zoom-in-95 fade-in duration-1000 delay-300 fill-mode-both">
                    {/* Main Image Container */}
                    <div className="relative w-full max-w-[500px] mx-auto z-10">
                        {/* Decorative inner glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2.5rem] blur-xl transform translate-x-4 translate-y-8 pointer-events-none"></div>

                        <img
                            src="/technician.png"
                            alt="Technician repairing mobile device"
                            className="relative z-10 w-full object-cover rounded-[2rem] shadow-2xl border-8 border-white/60 aspect-[4/5]"
                        />

                        {/* Floating Glass Card 1: Rating */}
                        <div className="absolute top-12 -left-12 z-20 animate-bounce" style={{ animationDuration: '4s' }}>
                            <div className="backdrop-blur-xl bg-white/80 border border-white p-4 rounded-2xl shadow-[0_20px_40px_rgb(0,0,0,0.08)] flex items-center gap-4">
                                <div className="bg-amber-100 p-2.5 rounded-xl">
                                    <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                                </div>
                                <div>
                                    <p className="text-slate-900 font-bold text-lg leading-tight">4.9/5</p>
                                    <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Top Rated</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Glass Card 2: Status */}
                        <div className="absolute bottom-20 -right-16 z-20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                            <div className="backdrop-blur-xl bg-white/80 border border-white p-4 rounded-2xl shadow-[0_20px_40px_rgb(0,0,0,0.08)] flex items-center gap-4">
                                <div className="relative flex">
                                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center z-10 border-2 border-white">
                                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center -ml-3 z-0 border-2 border-white">
                                        <Zap className="w-5 h-5 text-blue-600" />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-slate-900 font-bold leading-tight">Verified Techs</p>
                                    <p className="text-emerald-600 text-xs font-bold bg-emerald-50 inline-block px-1.5 py-0.5 rounded mt-1">Ready to dispatch</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Element 3: Abstract Shape */}
                        <div className="absolute -bottom-8 -left-4 z-0 w-24 h-24 bg-gradient-to-br from-indigo-400 to-primary rounded-full blur-2xl opacity-60 animate-pulse" style={{ animationDuration: '3s' }}></div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;
