import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 gap-8">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center p-12 rounded-3xl bg-neutral-900/30 backdrop-blur-md border border-white/10 shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] relative overflow-hidden w-full max-w-3xl"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-6"
                >
                    Welcome Admin
                </motion.h1>

                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-1 bg-white mx-auto mb-6 max-w-xs"
                ></motion.div>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-xl text-gray-300 tracking-wide"
                >
                    SWADSHI DRIVE Dashboard
                </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
                {/* Try the Motor Card */}
                <a href="/swadeshi-drive---sih/index.html" class="dashboard-card block h-full">
                    <div className="h-full p-8 rounded-2xl bg-[#141414]/90 backdrop-blur-sm border border-white/5 text-center flex flex-col items-center justify-center hover:shadow-[0_0_20px_rgba(0,0,0,0.6)] hover:scale-105 transition-all duration-300 cursor-pointer">
                        <h2 className="text-2xl font-bold text-white mb-4">Try the Motor</h2>
                        <p className="text-gray-300">
                            Interactive test bench to tune motor inputs and visualize performance.
                        </p>
                    </div>
                </a>

                {/* Motor Comparison Card */}
                <Link to="/comparison" className="block h-full">
                    <div className="h-full p-8 rounded-2xl bg-[#141414]/90 backdrop-blur-sm border border-white/5 text-center flex flex-col items-center justify-center hover:shadow-[0_0_20px_rgba(0,0,0,0.6)] hover:scale-105 transition-all duration-300 cursor-pointer">
                        <h2 className="text-2xl font-bold text-white mb-4">Motor Comparison</h2>
                        <p className="text-gray-300">
                            Compare PMSM vs FA-SynRM motors with detailed animations and data.
                        </p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
