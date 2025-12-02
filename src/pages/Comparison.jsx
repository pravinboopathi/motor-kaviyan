import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Comparison = () => {
    const comparisonData = [
        {
            feature: 'Magnet Material',
            pmsm: 'NdFeB (Rare-Earth)',
            fasynrm: 'Ferrite (Ceramic)',
            highlight: true
        },
        {
            feature: 'Availability',
            pmsm: 'Import Dependent (China)',
            fasynrm: 'Globally Abundant',
            highlight: true
        },
        {
            feature: 'Cost',
            pmsm: '$$$ High',
            fasynrm: '$$ Low - Medium',
            highlight: true
        },
        {
            feature: 'Supply Chain Risk',
            pmsm: 'High Risk',
            fasynrm: 'Minimal Risk',
            highlight: true
        },
        {
            feature: 'Power',
            pmsm: '0.75 kW',
            fasynrm: '0.55 kW',
            highlight: false
        },
        {
            feature: 'Efficiency',
            pmsm: 'Excellent (95-98%)',
            fasynrm: 'Very Good (92-95%)',
            highlight: false
        },
        {
            feature: 'Heat Loss',
            pmsm: 'More',
            fasynrm: 'Less',
            highlight: true
        },
        {
            feature: 'Speed Stability',
            pmsm: 'Unstable',
            fasynrm: 'Stable',
            highlight: true
        },
        {
            feature: 'Environmental Impact',
            pmsm: 'High (mining)',
            fasynrm: 'Low (sustainable)',
            highlight: true
        },
        {
            feature: 'Maintenance',
            pmsm: 'Complex',
            fasynrm: 'Simple',
            highlight: true
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-white pt-16"
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="py-16 text-center border-b border-gray-200">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        PERFORMANCE BENCHMARK
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Side-by-side analysis of conventional PMSM motors versus our innovative FA-SynRM technology.
                    </p>
                </div>

                {/* Comparison Table */}
                <div className="py-16">
                    <div className="flex justify-between items-end mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Technical Specifications</h2>
                        <div className="flex gap-4 text-sm font-medium">
                            <span className="flex items-center gap-2 text-gray-500">
                                <span className="w-3 h-3 rounded-full bg-gray-400"></span> Standard Motor
                            </span>
                            <span className="flex items-center gap-2 text-[#0066cc]">
                                <span className="w-3 h-3 rounded-full bg-[#0066cc]"></span> Our Solution
                            </span>
                        </div>
                    </div>

                    <div className="border border-gray-200 rounded-sm overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-900 text-white">
                                    <th className="p-4 font-semibold uppercase tracking-wide text-sm text-left border-r border-gray-700">Parameter</th>
                                    <th className="p-4 font-semibold uppercase tracking-wide text-sm text-left text-gray-400 border-r border-gray-700">PMSM (Conventional)</th>
                                    <th className="p-4 font-bold uppercase tracking-wide text-sm text-left text-[#0066cc] bg-[#0066cc]/10">FA-SynRM (Swadeshi)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonData.map((row, index) => (
                                    <tr 
                                        key={index} 
                                        className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                                    >
                                        <td className="p-4 font-semibold text-gray-900 border-r border-gray-100">{row.feature}</td>
                                        <td className="p-4 text-gray-600 border-r border-gray-100">{row.pmsm}</td>
                                        <td className={`p-4 font-semibold ${row.highlight ? 'text-[#0066cc]' : 'text-gray-700'}`}>
                                            {row.fasynrm}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Advantages Grid */}
                <div className="py-16 grid md:grid-cols-2 gap-8">
                    {/* Advantages */}
                    <div className="border border-gray-200 p-8 rounded-sm">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                            <CheckCircle className="text-green-600" size={24} />
                            <h3 className="text-xl font-bold text-gray-900">FA-SynRM Advantages</h3>
                        </div>
                        
                        <div className="space-y-4">
                            {[
                                "Sustainable & Eco-friendly (No Rare Earths)",
                                "Cost-Effective Manufacturing",
                                "Supply Chain Independence",
                                "Superior Heat Management"
                            ].map((text, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                                    <p className="text-gray-700">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Limitations */}
                    <div className="border border-gray-200 p-8 rounded-sm bg-gray-50">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                            <XCircle className="text-red-500" size={24} />
                            <h3 className="text-xl font-bold text-gray-900">PMSM Limitations</h3>
                        </div>

                        <div className="space-y-4">
                            {[
                                "Dependent on imported rare-earth materials",
                                "High production costs",
                                "Geopolitical supply risks",
                                "Complex maintenance",
                                "Environmental mining impact"
                            ].map((text, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <XCircle className="text-red-400 flex-shrink-0 mt-0.5" size={18} />
                                    <p className="text-gray-600">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="py-16 text-center">
                    <div className="max-w-2xl mx-auto border border-gray-200 p-12 rounded-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Validate the Performance
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Run a real-time simulation to compare efficiency, torque, and power output
                        </p>
                        <Link to="/simulation">
                            <button className="px-8 py-3 bg-[#0066cc] text-white font-bold text-sm uppercase tracking-wide hover:bg-[#0052a3] transition-colors rounded-sm inline-flex items-center gap-2">
                                LAUNCH SIMULATION <ArrowRight size={18} />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Comparison;
