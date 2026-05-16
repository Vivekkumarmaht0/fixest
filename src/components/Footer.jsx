import React from 'react';
import { Phone, MapPin, Mail, ArrowRight, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const XLogo = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand & About */}
                    <div className="col-span-1 lg:col-span-1">
                        <div className="mb-6">
                            <Logo textWhite={true} />
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            India's most trusted doorstep electronics repair service. Certified technicians, genuine parts, and unmatched convenience.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
                                <Facebook className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
                                <Instagram className="w-5 h-5 text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
                                <XLogo className="w-4 h-4 text-white" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
                                <Linkedin className="w-5 h-5 text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Company</h4>
                        <ul className="space-y-4">
                            <li><a href="/#about" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">About Us</a></li>
                            <li><a href="/#services" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">Our Services</a></li>
                            <li><a href="/#how-it-works" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">How It Works</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Services</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">Smartphone Repair</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">Laptop Repair</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">MacBook Repair</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors inline-block hover:translate-x-1 transform duration-200">Tablet Repair</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                                <span className="text-gray-400">Ranchi, Jharkhand, India — 834001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                                <a href="tel:+918106720759" className="text-gray-400 hover:text-secondary transition-colors">+91 81067 20759</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                                <a href="mailto:support@fixest.in" className="text-gray-400 hover:text-secondary transition-colors">support@fixest.in</a>
                            </li>
                        </ul>
                    </div>

                </div>



                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Fixest Repair. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/warranty" className="hover:text-white transition-colors cursor-pointer text-gray-500 font-medium">Warranty</Link>
                        <Link to="/privacy" className="hover:text-white transition-colors cursor-pointer text-gray-500 font-medium">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors cursor-pointer text-gray-500 font-medium">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
