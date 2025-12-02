import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                {/* Main Footer Content */}
                <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-[#0066cc] rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                            </div>
                            <span className="text-lg font-bold">
                                <span className="text-[#0066cc]">SWADESHI</span> <span className="text-gray-900">DRIVE</span>
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 max-w-md">
                            Revolutionizing electric mobility with sustainable, high-performance motor technologies. 
                            Building the future of transportation.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center text-gray-600 hover:border-[#0066cc] hover:text-[#0066cc] transition-colors">
                                <Linkedin size={16} />
                            </a>
                            <a href="#" className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center text-gray-600 hover:border-[#0066cc] hover:text-[#0066cc] transition-colors">
                                <Github size={16} />
                            </a>
                            <a href="#" className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center text-gray-600 hover:border-[#0066cc] hover:text-[#0066cc] transition-colors">
                                <Mail size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Navigation</h4>
                        <ul className="space-y-2">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About', path: '/about' },
                                { name: 'Project', path: '/project' },
                                { name: '3D Viewer', path: '/3d-viewer' },
                                { name: 'Simulation', path: '/simulation' },
                                { name: 'Comparison', path: '/comparison' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-gray-600 hover:text-[#0066cc] transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Contact</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li className="flex items-start gap-2">
                                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                                <span>Chennai, Tamil Nadu, India</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} />
                                <span>info@swadeshidrive.com</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} />
                                <span>+91 XXXXX XXXXX</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-600 text-sm">
                            © {new Date().getFullYear()} Swadeshi Drive. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm text-gray-600">
                            <a href="#" className="hover:text-[#0066cc] transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-[#0066cc] transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
