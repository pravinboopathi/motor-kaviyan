import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section - Clean and Minimal */}
            <section className="relative min-h-screen flex items-center justify-center pt-20">
                {/* Faint Motor Schematic Background */}
                <div 
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1581092162384-8987c1d64718?q=80&w=2070')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                ></div>

                {/* Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
                    {/* Badge */}
                    <div className="inline-block mb-6">
                        <span className="px-5 py-2 border-2 border-[#0066cc] text-[#0066cc] text-xs font-bold uppercase tracking-wider rounded-sm">
                            NEXT GEN PROPULSION
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        <div className="text-gray-900 mb-2">RARE-EARTH-FREE</div>
                        <div className="text-[#0066cc]">HIGH EFFICIENCY</div>
                    </h1>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
                        Revolutionizing electric mobility with sustainable, high-performance motor technologies. 
                        Experience &gt;90% efficiency without geopolitical dependency.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                        <Link to="/simulation">
                            <button className="px-8 py-3 bg-[#0066cc] text-white font-bold text-sm uppercase tracking-wide hover:bg-[#0052a3] transition-colors rounded-sm shadow-sm">
                                TRY SIMULATION
                            </button>
                        </Link>
                        <Link to="/project">
                            <button className="px-8 py-3 border-2 border-gray-400 text-gray-700 font-bold text-sm uppercase tracking-wide hover:border-[#0066cc] hover:text-[#0066cc] transition-colors rounded-sm">
                                LEARN MORE
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-[#0066cc] mb-2">92-95%</div>
                            <div className="text-sm text-gray-600 uppercase tracking-wide">Efficiency</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-[#0066cc] mb-2">0%</div>
                            <div className="text-sm text-gray-600 uppercase tracking-wide">Rare-Earth Materials</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-[#0066cc] mb-2">800 Nm</div>
                            <div className="text-sm text-gray-600 uppercase tracking-wide">Rated Torque</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Why FA-SynRM?
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Sustainable',
                                description: 'Uses abundant ceramic ferrite magnets instead of rare-earth NdFeB'
                            },
                            {
                                title: 'Cost-Effective',
                                description: 'Lower material costs and no supply chain vulnerability'
                            },
                            {
                                title: 'High Performance',
                                description: '92-95% efficiency with superior thermal management'
                            }
                        ].map((feature, index) => (
                            <div key={index} className="border border-gray-200 p-8 hover:border-[#0066cc] transition-colors rounded-sm">
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technical Video Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            See the Technology
                        </h2>
                        <p className="text-lg text-gray-600">
                            Understanding FA-SynRM motor operation
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
                        <div className="aspect-video bg-gray-100 flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                                    </svg>
                                </div>
                                                <p className="text-gray-500">Video demonstration coming soon</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
