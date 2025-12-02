import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Shield } from 'lucide-react';

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center min-h-[calc(100vh-4rem)]"
        >
            {/* Hero Section */}
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">

                {/* Video Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-5xl aspect-video bg-neutral-900 rounded-2xl shadow-2xl overflow-hidden border border-white/10 relative group mb-12"
                >
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 group-hover:bg-black/40 transition-colors duration-300">
                        <span className="text-neutral-400 text-lg font-medium group-hover:text-white transition-colors duration-300">
                            Project Demo Video (1:30)
                        </span>
                    </div>
                    {/* Simulating video controls */}
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-center px-4 space-x-4">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30">
                            <div className="w-0 h-0 border-t-4 border-t-transparent border-l-8 border-l-white border-b-4 border-b-transparent ml-1"></div>
                        </div>
                        <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                            <div className="w-1/3 h-full bg-white"></div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center max-w-3xl"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        Welcome to SWADSHI DRIVE
                    </h1>
                    <p className="text-xl text-neutral-400 font-light mb-10 leading-relaxed">
                        Empowering Smart Mobility with Innovation. A next-generation solution for intelligent transportation systems.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/project">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300"
                            >
                                Explore Project
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </motion.button>
                        </Link>
                        <button
                            onClick={() => window.open("https://sih.gov.in/sih2025PS", "_blank", "noopener,noreferrer")}
                            className="px-8 py-4 bg-neutral-800 text-white rounded-full font-bold text-lg flex items-center border border-white/10 hover:bg-neutral-700 hover:border-white/30 transition-all duration-300"
                        >
                            View Problem Statements
                            <FileText className="ml-2 h-5 w-5" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Backed By Section */}
            <div className="w-full bg-neutral-900/30 border-y border-white/5 py-16 mt-12 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-2xl font-bold text-white mb-2">Backed By & Built For</h2>
                        <p className="text-gray-400 mb-10">Built under India’s National Innovation Ecosystem</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center">
                            {/* SIH Logo */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-black/40 p-6 rounded-xl border border-white/10 w-full max-w-xs flex flex-col items-center justify-center h-32 shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
                            >
                                <img src="/sih-logo-2025.png" alt="SIH 2025" className="h-16 w-auto object-contain mb-2" />
                                <span className="text-[10px] text-gray-500 font-medium tracking-wide uppercase text-center">Smart India Hackathon 2025</span>
                            </motion.div>

                            {/* DST Logo */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-black/40 p-6 rounded-xl border border-white/10 w-full max-w-xs flex flex-col items-center justify-center h-32 shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
                            >
                                <img src="/dst-logo.png" alt="DST" className="h-16 w-auto object-contain mb-2" />
                                <span className="text-[10px] text-gray-500 font-medium tracking-wide uppercase text-center">Department of Science & Technology</span>
                            </motion.div>

                            {/* College Logo */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="bg-black/40 p-6 rounded-xl border border-white/10 w-full max-w-xs flex flex-col items-center justify-center h-32 shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
                            >
                                <img src="/srcas-logo.png" alt="Sri Ramakrishna College of Arts & Science" className="h-16 w-auto object-contain mb-2" />
                                <span className="text-[10px] text-gray-500 font-medium tracking-wide uppercase text-center">Sri Ramakrishna College of Arts & Science</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

export default Home;
