import React, { useState } from 'react';
import { Shield, ShieldCheck, ShieldPlus, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Warranty = () => {
    const [serviceId, setServiceId] = useState('');

    return (
        <div className="space-y-6 text-gray-700 leading-relaxed">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-4">1. Warranty Coverage Tiers</h3>
                <p className="mb-6">
                    Fixest Repair offers a tiered warranty system on all repairs performed by our certified technicians. After every completed repair, a warranty is automatically generated and attached to your booking. You will receive a QR code on your invoice for easy tracking.
                </p>
                
                {/* Service ID Extension Input */}
                <div className="mb-8 bg-blue-50 border border-blue-100 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
                    <div>
                        <h4 className="text-lg font-bold text-blue-900">Extend Your Existing Warranty</h4>
                        <p className="text-blue-700 text-sm">Enter your previous Service ID to upgrade your coverage.</p>
                    </div>
                    <div className="w-full md:w-auto relative">
                        <input 
                            type="text" 
                            placeholder="Service ID (e.g. FIX-123)"
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            className="w-full md:w-64 pl-10 pr-4 py-2.5 rounded-xl border border-blue-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                        <Search className="w-4 h-4 text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Standard Tier */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 mb-1">Standard</h4>
                        <div className="mb-4">
                            <span className="text-2xl font-black text-gray-900">Free</span>
                        </div>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 15 Days Coverage
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 1 Max Claim
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Auto-applied to every repair
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                            <div className="w-full bg-gray-50 text-gray-400 text-center py-2.5 rounded-xl font-medium border border-gray-100 select-none">
                                Included by Default
                            </div>
                        </div>
                    </div>

                    {/* Extended Tier */}
                    <div className="bg-white border-2 border-primary rounded-2xl p-6 shadow-lg relative transform md:-translate-y-2">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Popular
                        </div>
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 mb-1">Extended</h4>
                        <div className="mb-4">
                            <span className="text-sm text-gray-400">Starts at</span> <span className="text-2xl font-black text-gray-900">₹149</span>
                        </div>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-primary" /> 45 Days Coverage
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-primary" /> 2 Max Claims
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                <CheckCircle2 className="w-4 h-4 text-primary" /> Opt-in at checkout
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-blue-100 w-full">
                            <Link to={`/book?extend=true&tier=Extended${serviceId ? `&serviceId=${serviceId}` : ''}`} className="block w-full bg-primary hover:bg-primary-hover text-white text-center py-2.5 rounded-xl font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                                Upgrade Now
                            </Link>
                        </div>
                    </div>

                    {/* Total Protection Tier */}
                    <div className="bg-gray-900 rounded-2xl p-6 shadow-xl relative text-white border border-gray-800">
                        <div className="w-12 h-12 bg-gray-800 text-secondary rounded-xl flex items-center justify-center mb-4">
                            <ShieldPlus className="w-6 h-6" />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-1">Total Protection</h4>
                        <div className="mb-4">
                            <span className="text-sm text-gray-400">Starts at</span> <span className="text-2xl font-black text-white">₹299</span>
                        </div>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-sm text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-secondary" /> 90 Days Coverage
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-secondary" /> 3 Max Claims
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-300">
                                <CheckCircle2 className="w-4 h-4 text-secondary" /> Suggested for repairs {'>'} ₹1000
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-gray-800 w-full">
                            <Link to={`/book?extend=true&tier=Total Protection${serviceId ? `&serviceId=${serviceId}` : ''}`} className="block w-full bg-secondary hover:bg-secondary-hover text-gray-900 text-center py-2.5 rounded-xl font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                                Get Total Protection
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. What is Not Covered</h3>
                <p className="mb-2">Our warranty does not cover the following:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Subsequent accidental or liquid damage to the device.</li>
                    <li>Software-related issues or data loss.</li>
                    <li>Damage resulting from misuse, tampering, or attempted repairs by third parties.</li>
                    <li>Pre-existing conditions that were not addressed during the repair.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Claiming Warranty</h3>
                <p>
                    To initiate a warranty claim, simply scan the QR code on your digital invoice or contact our support team at support@fixest.in with your service reference number. We will schedule a free diagnostic visit. If the issue is covered under warranty and within your tier's claim limit, we will rectify it at no additional cost.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">4. Limitation of Liability</h3>
                <p>
                    Fixest Repair's liability is limited to the cost of the repair service provided. We are not liable for indirect, incidental, or consequential damages arising from the use of our services or any loss of data.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5. Contact Us</h3>
                <p>
                    If you have questions regarding our warranty policy, you may email us at support@fixest.in or by post to:
                    <br/><br/>
                    Fixest Repair<br/>
                    Hari Om Tower, Ranchi<br/>
                    Jharkhand, India — 834001
                </p>
            </section>
        </div>
    );
};

export default Warranty;
