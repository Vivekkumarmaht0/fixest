import React, { useState, useMemo } from 'react';
import { Calculator, Smartphone, Battery, Search, ChevronDown, CheckCircle2, ArrowRight, Wrench, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEVICE_DATA = {
    "Smartphone": {
        "Apple iPhone 14 Pro Max": {
            "Screen Replacement": 12999,
            "Battery Replacement": 4999,
            "Charging Port Repair": 3499,
            "Diagnostic Scan": 299,
        },
        "Apple iPhone 13": {
            "Screen Replacement": 8499,
            "Battery Replacement": 2999,
            "Charging Port Repair": 2499,
            "Diagnostic Scan": 299,
        },
        "Samsung Galaxy S23 Ultra": {
            "Screen Replacement": 14999,
            "Battery Replacement": 3999,
            "Charging Port Repair": 2999,
            "Diagnostic Scan": 299,
        },
        "Samsung Galaxy S22": {
            "Screen Replacement": 9999,
            "Battery Replacement": 2499,
            "Charging Port Repair": 1999,
            "Diagnostic Scan": 299,
        },
        "OnePlus 11": {
            "Screen Replacement": 7999,
            "Battery Replacement": 2199,
            "Charging Port Repair": 1899,
            "Diagnostic Scan": 299,
        }
    },
    "Laptop": {
        "Apple MacBook Pro M2": {
            "Screen Replacement": 34999,
            "Battery Replacement": 12999,
            "Keyboard Repair": 8999,
            "Diagnostic Scan": 499,
        },
        "Apple MacBook Air M1": {
            "Screen Replacement": 24999,
            "Battery Replacement": 8999,
            "Keyboard Repair": 6999,
            "Diagnostic Scan": 499,
        },
        "Dell XPS 15": {
            "Screen Replacement": 18999,
            "Battery Replacement": 6999,
            "Keyboard Repair": 4999,
            "Diagnostic Scan": 499,
        }
    },
    "Tablet": {
        "Apple iPad Pro 12.9": {
            "Screen Replacement": 22999,
            "Battery Replacement": 7999,
            "Charging Port Repair": 4999,
            "Diagnostic Scan": 399,
        },
        "Apple iPad Air 5": {
            "Screen Replacement": 14999,
            "Battery Replacement": 5999,
            "Charging Port Repair": 3499,
            "Diagnostic Scan": 399,
        }
    }
};

const PricingSection = () => {
    const [deviceType, setDeviceType] = useState("");
    const [brandModel, setBrandModel] = useState("");
    const [issue, setIssue] = useState("");

    const handleDeviceTypeChange = (e) => {
        setDeviceType(e.target.value);
        setBrandModel("");
        setIssue("");
    };

    const handleBrandModelChange = (e) => {
        setBrandModel(e.target.value);
        setIssue("");
    };

    const availableModels = deviceType ? Object.keys(DEVICE_DATA[deviceType] || {}) : [];
    const availableIssues = brandModel ? Object.keys(DEVICE_DATA[deviceType]?.[brandModel] || {}) : [];

    const estimatedPrice = useMemo(() => {
        if (deviceType && brandModel && issue) {
            return DEVICE_DATA[deviceType]?.[brandModel]?.[issue] || null;
        }
        return null;
    }, [deviceType, brandModel, issue]);

    return (
        <section className="relative py-28 px-6 bg-slate-50 overflow-hidden font-sans" id="pricing">
            {/* Background Orbs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
                <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative max-w-7xl mx-auto z-10">
                
                {/* Top Section: Instant Repair Estimate */}
                <div className="text-center max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white text-primary font-bold text-xs tracking-widest uppercase mb-6 shadow-sm border border-primary/20">
                        Get an Estimate
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                        Instant <span className="text-primary">Repair Quote</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
                        Select your device and issue to get an immediate, transparent estimate. No hidden fees, just expert service.
                    </p>
                </div>

                {/* Calculator Card */}
                <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white overflow-hidden flex flex-col md:flex-row mb-32 relative animate-in fade-in slide-in-from-bottom-12 duration-700 delay-150">
                    {/* Left Accent Bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-primary to-secondary hidden md:block"></div>
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-secondary md:hidden"></div>

                    {/* Left Side: Inputs */}
                    <div className="flex-1 p-8 md:p-14 md:pl-16">
                        <div className="space-y-8">
                            {/* Device Type */}
                            <div className="group">
                                <label className="block text-sm font-bold text-slate-900 mb-3 group-focus-within:text-primary transition-colors">Device Type</label>
                                <div className="relative">
                                    <select 
                                        className="w-full appearance-none bg-slate-50/50 border border-slate-200 text-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-lg"
                                        value={deviceType}
                                        onChange={handleDeviceTypeChange}
                                    >
                                        <option value="" disabled>Select device type</option>
                                        {Object.keys(DEVICE_DATA).map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 pointer-events-none group-focus-within:text-primary transition-colors" />
                                </div>
                            </div>

                            {/* Brand & Model */}
                            <div className="group">
                                <label className="block text-sm font-bold text-slate-900 mb-3 group-focus-within:text-primary transition-colors">Brand & Model</label>
                                <div className="relative">
                                    <select 
                                        className="w-full appearance-none bg-slate-50/50 border border-slate-200 text-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        value={brandModel}
                                        onChange={handleBrandModelChange}
                                        disabled={!deviceType}
                                    >
                                        <option value="" disabled>Select brand and model</option>
                                        {availableModels.map(model => (
                                            <option key={model} value={model}>{model}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 pointer-events-none group-focus-within:text-primary transition-colors" />
                                </div>
                            </div>

                            {/* Issue */}
                            <div className="group">
                                <label className="block text-sm font-bold text-slate-900 mb-3 group-focus-within:text-primary transition-colors">Issue</label>
                                <div className="relative">
                                    <select 
                                        className="w-full appearance-none bg-slate-50/50 border border-slate-200 text-slate-800 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        value={issue}
                                        onChange={(e) => setIssue(e.target.value)}
                                        disabled={!brandModel}
                                    >
                                        <option value="" disabled>Select what needs fixing</option>
                                        {availableIssues.map(issueItem => (
                                            <option key={issueItem} value={issueItem}>{issueItem}</option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 pointer-events-none group-focus-within:text-primary transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Results */}
                    <div className="flex-1 bg-slate-50/50 p-8 md:p-14 flex items-center justify-center border-t md:border-t-0 md:border-l border-slate-100 backdrop-blur-md">
                        {!estimatedPrice ? (
                            <div className="text-center">
                                <div className="w-20 h-20 mx-auto bg-white rounded-3xl shadow-sm flex items-center justify-center mb-8 text-slate-300 border border-slate-100">
                                    <Calculator className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-black text-slate-900 mb-4">Awaiting Details</h3>
                                <p className="text-slate-500 font-medium max-w-[280px] mx-auto text-lg leading-relaxed">
                                    Please fill out the selections to the left to generate your instant estimate.
                                </p>
                            </div>
                        ) : (
                            <div className="text-center w-full animate-in fade-in zoom-in-95 duration-500">
                                <div className="inline-block px-5 py-2 bg-emerald-50 text-emerald-600 font-bold rounded-full text-sm mb-8 border border-emerald-100 shadow-sm shadow-emerald-100/50">
                                    Estimate Ready
                                </div>
                                <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-3">Estimated Cost</p>
                                <h3 className="text-6xl font-black text-slate-900 mb-8 flex items-center justify-center tracking-tight">
                                    <span className="text-3xl mr-1 text-slate-400 font-bold">₹</span>
                                    {estimatedPrice.toLocaleString()}
                                </h3>
                                <div className="bg-white/80 rounded-2xl p-5 border border-slate-100 shadow-sm mb-10 text-left backdrop-blur-sm">
                                    <div className="flex items-start justify-between border-b border-slate-50 pb-4 mb-4">
                                        <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Device</span>
                                        <span className="text-slate-900 font-black text-right">{brandModel}</span>
                                    </div>
                                    <div className="flex items-start justify-between">
                                        <span className="text-slate-500 text-sm font-bold uppercase tracking-wider">Service</span>
                                        <span className="text-slate-900 font-black text-right">{issue}</span>
                                    </div>
                                </div>
                                <Link to="/book" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-[0_8px_30px_rgb(59,130,246,0.3)] hover:-translate-y-1 flex items-center justify-center gap-2">
                                    Book This Repair
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Section: Transparent Pricing */}
                <div className="text-center max-w-3xl mx-auto mb-16 mt-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-white text-primary font-bold text-xs tracking-widest uppercase mb-6 shadow-sm border border-primary/20">
                        Pricing Plans
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                        Transparent <span className="text-primary">Pricing</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
                        Simple and honest pricing with absolutely no hidden charges.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto relative z-10">
                    {/* Card 1: Diagnosis */}
                    <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/50 border border-white transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-slate-300/50 group animate-in fade-in slide-in-from-bottom-12 delay-400">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                            <Search className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-3">Diagnosis</h3>
                        <div className="mb-6 flex items-baseline gap-1">
                            <span className="text-5xl font-black text-slate-900">₹99</span>
                            <span className="text-slate-500 font-bold">/only</span>
                        </div>
                        <p className="text-slate-500 font-medium mb-8 border-b border-slate-100 pb-8 min-h-[80px] leading-relaxed">
                            Comprehensive device inspection & detailed issue detection report.
                        </p>
                        <ul className="space-y-5 mb-8">
                            <li className="flex items-center gap-4 text-slate-700 font-bold">
                                <div className="bg-emerald-50 p-1 rounded-full"><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div> Expert analysis
                            </li>
                            <li className="flex items-center gap-4 text-slate-700 font-bold">
                                <div className="bg-emerald-50 p-1 rounded-full"><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div> Detailed report
                            </li>
                        </ul>
                    </div>

                    {/* Card 2: Repair Service (Highlighted) */}
                    <div className="bg-gradient-to-br from-primary via-primary to-indigo-700 rounded-[2.5rem] p-10 shadow-2xl shadow-primary/30 border border-primary/50 transform md:scale-105 transition-all duration-500 hover:-translate-y-3 hover:shadow-primary/40 relative group z-20 animate-in fade-in zoom-in-95 delay-500">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2.5rem] pointer-events-none"></div>

                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-emerald-400 to-emerald-500 text-white font-black px-6 py-2 rounded-full text-sm shadow-xl shadow-emerald-500/30 whitespace-nowrap tracking-wider uppercase">
                            Recommended
                        </div>
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 backdrop-blur-md shadow-inner border border-white/20 group-hover:scale-110 transition-transform duration-500">
                            <Wrench className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-3">Repair Service</h3>
                        <div className="mb-6 flex flex-col">
                            <span className="text-sm text-blue-200 font-bold uppercase tracking-widest mb-1">Starts from</span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-6xl font-black text-white tracking-tight">₹199</span>
                            </div>
                        </div>
                        <p className="text-blue-100 font-medium mb-8 border-b border-white/10 pb-8 min-h-[80px] leading-relaxed">
                            Professional repair charges varying based on the specific issue.
                        </p>
                        <ul className="space-y-5 mb-8">
                            <li className="flex items-center gap-4 text-white font-bold">
                                <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm"><CheckCircle2 className="w-5 h-5 text-emerald-300" /></div> Free Diagnosis on Booking
                            </li>
                            <li className="flex items-center gap-4 text-white font-bold">
                                <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm"><CheckCircle2 className="w-5 h-5 text-emerald-300" /></div> Skilled technicians
                            </li>
                            <li className="flex items-center gap-4 text-white font-bold">
                                <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm"><CheckCircle2 className="w-5 h-5 text-emerald-300" /></div> Genuine quality parts
                            </li>
                        </ul>
                    </div>

                    {/* Card 3: Doorstep Service */}
                    <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/50 border border-white transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-slate-300/50 group animate-in fade-in slide-in-from-bottom-12 delay-600">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                            <Truck className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-3">Doorstep Service</h3>
                        <div className="mb-6 flex items-baseline gap-1">
                            <span className="text-5xl font-black text-slate-900">₹49</span>
                            <span className="text-slate-500 font-bold">/visit</span>
                        </div>
                        <p className="text-slate-500 font-medium mb-8 border-b border-slate-100 pb-8 min-h-[80px] leading-relaxed">
                            Convenient pickup & delivery right from your doorstep.
                        </p>
                        <ul className="space-y-5 mb-8">
                            <li className="flex items-center gap-4 text-slate-700 font-bold">
                                <div className="bg-emerald-50 p-1 rounded-full"><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div> Safe device handling
                            </li>
                            <li className="flex items-center gap-4 text-slate-700 font-bold">
                                <div className="bg-emerald-50 p-1 rounded-full"><CheckCircle2 className="w-5 h-5 text-emerald-500" /></div> On-time scheduling
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Footnote & CTA */}
                <div className="mt-20 flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700">
                    <p className="text-slate-500 font-bold max-w-2xl mx-auto bg-white/80 backdrop-blur-sm border border-slate-200 py-4 px-8 rounded-full text-center text-sm shadow-sm mb-10">
                        * Final repair cost depends on the specific issue and will be shared before confirmation.
                    </p>

                    <Link to="/book" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white text-lg font-bold rounded-2xl transition-all duration-300 shadow-[0_8px_30px_rgb(59,130,246,0.3)] hover:-translate-y-1 flex items-center justify-center gap-2">
                        Book Your Repair Now
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default PricingSection;
