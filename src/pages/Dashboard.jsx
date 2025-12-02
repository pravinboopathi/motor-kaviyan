import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Activity, ArrowRight, Server, Cpu, Wifi, Settings } from 'lucide-react';

const Dashboard = () => {
    const systemMetrics = [
        { label: "System Status", value: "Online", icon: <Wifi className="w-4 h-4 text-green-500" />, status: "bg-green-500/10 text-green-500" },
        { label: "Active Nodes", value: "12", icon: <Server className="w-4 h-4 text-blue-500" />, status: "bg-blue-500/10 text-blue-500" },
        { label: "CPU Load", value: "24%", icon: <Cpu className="w-4 h-4 text-purple-500" />, status: "bg-purple-500/10 text-purple-500" },
        { label: "Version", value: "v2.4.0", icon: <Settings className="w-4 h-4 text-slate-500" />, status: "bg-slate-500/10 text-slate-500" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Control Center
                    </h1>
                    <p className="text-slate-600">
                        Welcome back, Admin. System is running optimally.
                    </p>
                </motion.div>

                {/* System Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {systemMetrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between"
                        >
                            <div>
                                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{metric.label}</p>
                                <p className="text-lg font-bold text-slate-900">{metric.value}</p>
                            </div>
                            <div className={`p-2 rounded-lg ${metric.status}`}>
                                {metric.icon}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Actions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Launch Simulation Card */}
                    <Link to="/simulation" className="block group h-full">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="h-full bg-white rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl hover:border-blue-500 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Zap className="w-32 h-32 text-blue-600" />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform duration-300">
                                    <Zap className="w-7 h-7" />
                                </div>
                                
                                <h2 className="text-2xl font-bold text-slate-900 mb-3">Launch Simulation</h2>
                                <p className="text-slate-600 mb-8 leading-relaxed max-w-sm">
                                    Access the real-time motor simulation environment. Configure parameters, visualize torque-speed characteristics, and analyze efficiency.
                                </p>
                                
                                <span className="inline-flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform">
                                    Start Session <ArrowRight className="ml-2 w-5 h-5" />
                                </span>
                            </div>
                        </motion.div>
                    </Link>

                    {/* Compare Technology Card */}
                    <Link to="/comparison" className="block group h-full">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="h-full bg-white rounded-2xl p-8 border border-slate-200 shadow-lg hover:shadow-xl hover:border-emerald-500 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Activity className="w-32 h-32 text-emerald-600" />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform duration-300">
                                    <Activity className="w-7 h-7" />
                                </div>
                                
                                <h2 className="text-2xl font-bold text-slate-900 mb-3">Comparative Analysis</h2>
                                <p className="text-slate-600 mb-8 leading-relaxed max-w-sm">
                                    View detailed technical comparisons between Swadeshi Drive FA-SynRM technology and conventional PMSM motors.
                                </p>
                                
                                <span className="inline-flex items-center text-emerald-600 font-bold group-hover:translate-x-2 transition-transform">
                                    View Reports <ArrowRight className="ml-2 w-5 h-5" />
                                </span>
                            </div>
                        </motion.div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
