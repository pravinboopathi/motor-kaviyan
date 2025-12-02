import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Globe, Zap, Server, Database, Code, Activity } from 'lucide-react';

const Project = () => {
    const features = [
        { icon: <Activity className="w-6 h-6 text-blue-400" />, title: "Real-time Telemetry", desc: "Live monitoring of vehicle performance metrics." },
        { icon: <Cpu className="w-6 h-6 text-purple-400" />, title: "Adaptive Control", desc: "AI-driven cruise control algorithms." },
        { icon: <Zap className="w-6 h-6 text-yellow-400" />, title: "Energy Efficient", desc: "Optimized power management systems." },
        { icon: <Globe className="w-6 h-6 text-green-400" />, title: "IoT Integration", desc: "Seamless connectivity with cloud infrastructure." }
    ];

    const techStack = [
        { icon: <Cpu className="w-8 h-8" />, name: "Artificial Intelligence" },
        { icon: <Globe className="w-8 h-8" />, name: "IoT" },
        { icon: <Code className="w-8 h-8" />, name: "Web Application" },
        { icon: <Server className="w-8 h-8" />, name: "Embedded Systems" }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[calc(100vh-4rem)] p-8 max-w-7xl mx-auto flex flex-col justify-center"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full aspect-[4/3] bg-neutral-900 rounded-2xl shadow-2xl border border-white/10 flex items-center justify-center overflow-hidden relative group"
                >
                    <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                    ></motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                    <div className="relative z-10 text-center">
                        <span className="inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-semibold mb-2 backdrop-blur-sm border border-blue-500/30">
                            Project Spotlight
                        </span>
                        <h2 className="text-3xl font-bold text-white drop-shadow-lg">Swadshi Drive Visualization</h2>
                    </div>
                </motion.div>

                {/* Description Section */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-8"
                >
                    <div>
                        <h2 className="text-4xl font-bold text-white mb-6 border-l-4 border-blue-500 pl-6">
                            About Swadshi Drive
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-4">
                            Swadshi Drive is a smart mobility concept that focuses on advanced motor technology,
                            real-time analysis, eco-friendly drive techniques, and intelligent control systems.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            Our mission is to revolutionize the way we think about transportation by integrating
                            cutting-edge AI with robust hardware solutions.
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors duration-300 flex items-start space-x-3">
                                <div className="mt-1 bg-black/30 p-2 rounded-lg">{feature.icon}</div>
                                <div>
                                    <h4 className="text-white font-semibold">{feature.title}</h4>
                                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-4 pt-4">
                        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all duration-300 flex items-center">
                            View Live Demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                        <button className="px-6 py-3 bg-transparent border border-white/20 text-white rounded-lg font-semibold hover:bg-white/10 transition-all duration-300">
                            Explore System Architecture
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Tech Stack Section */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-t border-white/10 pt-16"
            >
                <h3 className="text-2xl font-bold text-white mb-8 text-center">Technology Stack</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {techStack.map((tech, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="flex flex-col items-center justify-center p-6 bg-neutral-900/50 rounded-xl border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300 group"
                        >
                            <div className="text-gray-400 group-hover:text-blue-400 transition-colors duration-300 mb-3">
                                {tech.icon}
                            </div>
                            <span className="text-gray-300 font-medium">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Project;
