import React from 'react';
import { Link } from 'react-router-dom';
import { FaReact, FaNode, FaPython } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiThreedotjs, SiMqtt, SiTensorflow, SiMongodb } from 'react-icons/si';
import { IoHardwareChipOutline } from 'react-icons/io5';

const Project = () => {
    return (
        <div className="min-h-screen bg-white pt-16">
            {/* Hero */}
            <section className="py-20 border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="max-w-4xl">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            PROJECT OVERVIEW
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Swadeshi Drive is revolutionizing electric motor technology through sustainable innovation 
                            and cutting-edge engineering, eliminating dependency on rare-earth materials.
                        </p>
                    </div>
                </div>
            </section>

            {/* Problem & Solution */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            PROBLEM & SOLUTION
                        </h2>
                        <div className="w-16 h-1 bg-[#0066cc]"></div>
                    </div>

                    {/* The Problem */}
                    <div className="mb-16">
                        <h3 className="text-xl font-bold text-[#0066cc] mb-6 uppercase">The Problem</h3>
                        <div className="border border-gray-200 p-8 rounded-sm">
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                Most high-performance electric motors rely on rare-earth magnets, whose supply chains are 
                                geopolitically concentrated and expensive. This dependence increases costs, hinders scalability 
                                of EVs and industrial applications, and poses strategic vulnerabilities.
                            </p>
                            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 italic text-gray-700">
                                "Existing motor systems lack an easy-to-use platform for testing efficiency, performance, and 
                                real-time simulation. Most tools are expensive and complex, making them inaccessible for 
                                students and small industries."
                            </div>
                        </div>
                    </div>

                    {/* The Solution */}
                    <div>
                        <h3 className="text-xl font-bold text-[#0066cc] mb-6 uppercase">Our Solution</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="border border-gray-200 p-8 rounded-sm">
                                <h4 className="text-lg font-bold text-gray-900 mb-4">FA-SynRM Technology</h4>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Ferrite-Assisted Synchronous Reluctance Motor that replaces expensive NdFeB magnets 
                                    with abundant ceramic ferrite, achieving 92-95% efficiency.
                                </p>
                                <Link to="/3d-viewer">
                                    <button className="text-[#0066cc] font-semibold text-sm hover:underline">
                                        EXPLORE 3D MODEL →
                                    </button>
                                </Link>
                            </div>
                            <div className="border border-gray-200 p-8 rounded-sm">
                                <h4 className="text-lg font-bold text-gray-900 mb-4">Simulation Platform</h4>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    Real-time motor simulation, performance comparison, and optimization tools 
                                    accessible to students, researchers, and small industries.
                                </p>
                                <Link to="/simulation">
                                    <button className="text-[#0066cc] font-semibold text-sm hover:underline">
                                        TRY SIMULATION →
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical Specifications */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">TECHNICAL SPECIFICATIONS</h2>
                    
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { label: 'Power Rating', value: '0.55 kW', color: 'emerald' },
                            { label: 'Efficiency', value: '92%', color: 'blue' },
                            { label: 'Materials', value: 'Ferrite/Steel', color: 'purple' },
                            { label: 'Cost Index', value: 'Low', color: 'green' },
                            { label: 'Thermal Stability', value: 'Excellent', color: 'orange' },
                            { label: 'Speed Control', value: 'Precise', color: 'cyan' },
                            { label: 'Rated Torque', value: '800 Nm', color: 'indigo' },
                            { label: 'Poles', value: '12', color: 'rose' },
                        ].map((spec, index) => (
                            <div key={index} className={`bg-white border border-${spec.color}-200 p-6 rounded-sm hover:border-${spec.color}-400 transition-colors`}>
                                <div className="text-sm text-gray-600 mb-2 uppercase tracking-wide">{spec.label}</div>
                                <div className={`text-2xl font-bold text-${spec.color}-600`}>{spec.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technology Stack - With Real Icons */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">TECHNOLOGY STACK</h2>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="border border-gray-200 p-6 rounded-sm">
                            <h3 className="font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">Frontend</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <FaReact className="text-[#61DAFB] text-2xl" />
                                    <span className="text-gray-700">React.js</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiTailwindcss className="text-[#06B6D4] text-2xl" />
                                    <span className="text-gray-700">Tailwind CSS</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiFramer className="text-[#0055FF] text-2xl" />
                                    <span className="text-gray-700">Framer Motion</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiThreedotjs className="text-gray-900 text-2xl" />
                                    <span className="text-gray-700">Three.js</span>
                                </div>
                            </div>
                        </div>

                        <div className="border border-gray-200 p-6 rounded-sm">
                            <h3 className="font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">Backend & IoT</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <FaNode className="text-[#339933] text-2xl" />
                                    <span className="text-gray-700">Node.js</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <IoHardwareChipOutline className="text-[#00979D] text-2xl" />
                                    <span className="text-gray-700">ESP32</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiMqtt className="text-[#660066] text-2xl" />
                                    <span className="text-gray-700">MQTT</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiMongodb className="text-[#47A248] text-2xl" />
                                    <span className="text-gray-700">MongoDB</span>
                                </div>
                            </div>
                        </div>

                        <div className="border border-gray-200 p-6 rounded-sm">
                            <h3 className="font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">AI & Data</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <SiTensorflow className="text-[#FF6F00] text-2xl" />
                                    <span className="text-gray-700">TensorFlow</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <FaPython className="text-[#3776AB] text-2xl" />
                                    <span className="text-gray-700">Python</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <SiMongodb className="text-[#47A248] text-2xl" />
                                    <span className="text-gray-700">Data Analytics</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-[#0066cc]">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Experience the Technology
                    </h2>
                    <p className="text-blue-100 mb-8">
                        Try our simulation or explore the 3D model
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/simulation">
                            <button className="px-8 py-3 bg-white text-[#0066cc] font-bold text-sm uppercase tracking-wide hover:bg-gray-100 transition-colors rounded-sm">
                                START SIMULATION
                            </button>
                        </Link>
                        <Link to="/comparison">
                            <button className="px-8 py-3 border-2 border-white text-white font-bold text-sm uppercase tracking-wide hover:bg-white/10 transition-colors rounded-sm">
                                VIEW COMPARISON
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Project;
