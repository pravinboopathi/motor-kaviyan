import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Settings, Zap, Activity, CheckCircle, Lock, Calculator, RotateCcw, Gauge, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MotorSimulation = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // --- State ---
    const [category, setCategory] = useState('fasynrm');
    const [inputs, setInputs] = useState({
        volts: 415,
        amps: 1.6,
        pf: 0.90,
        rpm: 1500,
        torque: 6.1
    });

    // Separate state for active simulation values (updated only on Calculate)
    const [simValues, setSimValues] = useState({ ...inputs });

    const [outputs, setOutputs] = useState({
        pIn: 0,
        pOut: 0,
        efficiency: 0,
        saliency: 3.0,
        Ld: 0.015,
        Lq: 0.045
    });

    // --- Refs for Animation ---
    const roadStripRef = useRef(null);
    const wheelsRef = useRef([]);
    const carGroupRef = useRef(null);

    // --- Constants ---
    const PRESETS = {
        pmsm: { volts: 415, amps: 1.5, pf: 0.95, rpm: 1500, torque: 6.1 },
        fasynrm: { volts: 415, amps: 1.6, pf: 0.90, rpm: 1500, torque: 6.1 }
    };

    // --- Effects ---
    useEffect(() => {
        if (!isAuthenticated) {
            // Optional: Redirect or show lock screen
            // navigate('/login'); 
        }
    }, [isAuthenticated, navigate]);

    // --- Handlers ---
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => ({ ...prev, [name]: parseFloat(value) }));
    };

    const handleCategoryChange = (e) => {
        const newCat = e.target.value;
        setCategory(newCat);
        setInputs(PRESETS[newCat]);
    };

    const handleCalculate = () => {
        setSimValues({ ...inputs });

        const { volts, amps, pf, rpm, torque } = inputs;

        // 1. Angular Speed (rad/s)
        const omega = 2 * Math.PI * rpm / 60;

        // 2. Mechanical Output Power (Watts)
        const pOut = omega * torque;

        // 3. Electrical Input Power (Watts) -> 3-phase formula
        const pIn = Math.sqrt(3) * volts * amps * pf;

        // 4. Efficiency
        let eff = 0;
        if (pIn > 0) {
            eff = (pOut / pIn) * 100;
        }

        // Cap efficiency based on motor type
        const maxEfficiency = category === 'pmsm' ? 98 : 95; // PMSM: 98%, FA-SynRM: 95%
        eff = Math.min(Math.max(eff, 0), maxEfficiency);

        setOutputs(prev => ({
            ...prev,
            pIn,
            pOut,
            efficiency: eff
        }));
    };

    const handleReset = () => {
        setInputs(PRESETS[category]);
        setSimValues(PRESETS[category]); // Reset sim values too
        // Reset outputs
        setOutputs({
            pIn: 0, pOut: 0, efficiency: 0, saliency: 3.0, Ld: 0.015, Lq: 0.045
        });
    };

    // --- Animation Effect (Depends on simValues, NOT inputs) ---
    useEffect(() => {
        const { rpm } = simValues;
        const { efficiency } = outputs;

        const strip = roadStripRef.current;
        const wheels = wheelsRef.current;
        const carGroup = carGroupRef.current;

        if (!strip) return;

        if (rpm === 0) {
            strip.style.animation = 'none';
            wheels.forEach(w => w && (w.style.animation = 'none'));
            if (carGroup) carGroup.style.animation = 'none';
            return;
        }

        // Restore animations
        wheels.forEach(w => w && (w.style.animation = 'wheel-spin 0.5s linear infinite'));
        if (carGroup) carGroup.style.animation = 'car-bounce 1s ease-in-out infinite alternate';

        // Calculate Visual Speed
        const rpmNorm = Math.min(Math.max(rpm / 6000, 0), 1);
        const effNorm = Math.min(Math.max(efficiency / 100, 0), 1);
        const speedFactor = 0.3 + 0.7 * ((rpmNorm + effNorm) / 2);

        // Duration logic
        const minDur = 0.5;
        const maxDur = 3.0;
        const duration = maxDur - ((maxDur - minDur) * speedFactor);

        strip.style.animation = `road-scroll ${duration}s linear infinite`;

        // Sync wheel spin
        const wheelDur = duration / 4;
        wheels.forEach(w => w && (w.style.animationDuration = `${wheelDur}s`));

    }, [simValues.rpm, outputs.efficiency]);


    if (!isAuthenticated) {
        return (
            <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center bg-slate-50">
                <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-red-200">
                        <Lock className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Access Restricted</h2>
                    <p className="text-slate-600 mb-8">
                        You need to be logged in to access the advanced motor simulation tools.
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto bg-slate-50"
        >

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 flex items-center gap-3">
                        <Gauge className="text-blue-600" /> Motor Simulation Lab
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Real-time analysis and performance benchmarking.
                    </p>
                </div>
                <div className="flex gap-2">
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        System Online
                    </div>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">

                {/* Left Col: Controls (3 cols) */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm h-full">
                        <div className="flex items-center gap-2 mb-6 text-slate-900 border-b border-slate-100 pb-4">
                            <Settings size={20} className="text-blue-600" />
                            <h2 className="text-lg font-bold">Configuration</h2>
                        </div>

                        {/* Motor Type */}
                        <div className="mb-6">
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Motor Type</label>
                            <div className="relative">
                                <select
                                    value={category}
                                    onChange={handleCategoryChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                                >
                                    <option value="pmsm">PMSM (Conventional)</option>
                                    <option value="fasynrm">FA-SynRM (Swadeshi)</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    ▼
                                </div>
                            </div>
                        </div>

                        {/* Sliders */}
                        <div className="space-y-6">
                            <ControlInput
                                label="Voltage (V)"
                                name="volts"
                                value={inputs.volts}
                                min={200} max={450} step={1}
                                onChange={handleInputChange}
                            />
                            <ControlInput
                                label="Current (A)"
                                name="amps"
                                value={inputs.amps}
                                min={0} max={6} step={0.05}
                                onChange={handleInputChange}
                            />
                            <ControlInput
                                label="Power Factor"
                                name="pf"
                                value={inputs.pf}
                                min={0.5} max={1.0} step={0.01}
                                onChange={handleInputChange}
                            />
                            <ControlInput
                                label="Speed (RPM)"
                                name="rpm"
                                value={inputs.rpm}
                                min={0} max={6000} step={10}
                                onChange={handleInputChange}
                            />
                            <ControlInput
                                label="Torque (Nm)"
                                name="torque"
                                value={inputs.torque}
                                min={0} max={10} step={0.1}
                                onChange={handleInputChange}
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-4 gap-2 mt-8">
                            <button
                                onClick={handleCalculate}
                                className="col-span-3 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-95"
                            >
                                <Play size={18} fill="currentColor" />
                                Simulate
                            </button>
                            <button
                                onClick={handleReset}
                                className="col-span-1 py-3 bg-slate-100 text-slate-600 rounded-lg font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center active:scale-95"
                                title="Reset"
                            >
                                <RotateCcw size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Col: Visualization & Output (9 cols) */}
                <div className="lg:col-span-9 space-y-6">

                    {/* Animation Container - Dark Mode Engineering Look */}
                    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 relative h-[400px] shadow-2xl">
                        {/* Overlay UI */}
                        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-20 pointer-events-none">
                            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-xs font-mono text-blue-400 flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                LIVE TEST BENCH
                            </div>
                            <div className="text-right">
                                <div className="text-white/50 text-xs font-mono">RPM</div>
                                <div className="text-white text-2xl font-bold font-mono tracking-wider">{simValues.rpm}</div>
                            </div>
                        </div>

                        {/* Grid Background */}
                        <div className="absolute inset-0 opacity-20" 
                             style={{ 
                                 backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', 
                                 backgroundSize: '40px 40px' 
                             }}>
                        </div>

                        {/* Scene */}
                        <div className="w-full h-full relative flex items-end justify-center pb-12 overflow-hidden">
                            
                            {/* Road */}
                            <div className="absolute bottom-0 w-full h-32 overflow-hidden">
                                <div className="absolute top-0 w-full h-1 bg-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                                <div ref={roadStripRef} className="flex w-[200%] h-full absolute left-0 road-strip">
                                    <div className="w-1/2 h-full bg-[#0B1120] relative border-t border-white/5 flex items-center">
                                        <div className="w-full h-1 bg-dashed-line opacity-20"></div>
                                    </div>
                                    <div className="w-1/2 h-full bg-[#0B1120] relative border-t border-white/5 flex items-center">
                                        <div className="w-full h-1 bg-dashed-line opacity-20"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Car */}
                            <div ref={carGroupRef} className="relative z-10 mb-6 car-group scale-125">
                                {/* Car Body CSS Art */}
                                <div className="w-40 h-16 relative">
                                    <div className="absolute bottom-4 left-0 w-full h-12 bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg shadow-lg border-t border-white/20"></div>
                                    <div className="absolute bottom-14 left-6 w-24 h-10 bg-gradient-to-r from-blue-600 to-blue-500 rounded-t-2xl border-t border-l border-white/20"></div>
                                    <div className="absolute bottom-14 left-8 w-20 h-8 bg-slate-800 rounded-t-xl border border-white/10"></div>
                                    
                                    {/* Headlight */}
                                    <div className="absolute bottom-8 right-0 w-2 h-4 bg-yellow-400 blur-[2px]"></div>
                                    <div className="absolute bottom-6 right-[-20px] w-24 h-8 bg-gradient-to-r from-yellow-400/30 to-transparent blur-md transform -rotate-12"></div>

                                    {/* Wheels */}
                                    <div ref={el => wheelsRef.current[0] = el} className="absolute bottom-0 left-4 w-10 h-10 bg-slate-900 border-2 border-slate-600 rounded-full wheel flex items-center justify-center">
                                        <div className="w-6 h-6 border border-slate-500 rounded-full"></div>
                                        <div className="w-1 h-full bg-slate-700 absolute"></div>
                                        <div className="h-1 w-full bg-slate-700 absolute"></div>
                                    </div>
                                    <div ref={el => wheelsRef.current[1] = el} className="absolute bottom-0 right-4 w-10 h-10 bg-slate-900 border-2 border-slate-600 rounded-full wheel flex items-center justify-center">
                                        <div className="w-6 h-6 border border-slate-500 rounded-full"></div>
                                        <div className="w-1 h-full bg-slate-700 absolute"></div>
                                        <div className="h-1 w-full bg-slate-700 absolute"></div>
                                    </div>
                                </div>
                                {/* Shadow */}
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-36 h-2 bg-black/60 blur-md rounded-full"></div>
                            </div>

                        </div>
                    </div>

                    {/* Metrics Grid - Digital Display Style */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <MetricCard
                            label="Input Power"
                            value={`${(outputs.pIn / 1000).toFixed(2)} kW`}
                            icon={<Zap size={20} className="text-yellow-500" />}
                        />
                        <MetricCard
                            label="Mechanical Power"
                            value={`${outputs.pOut.toFixed(2)} W`}
                            icon={<Activity size={20} className="text-blue-500" />}
                        />
                        <MetricCard
                            label="Efficiency"
                            value={`${outputs.efficiency.toFixed(2)}%`}
                            isHighlight={outputs.efficiency >= 90}
                            icon={<CheckCircle size={20} className={outputs.efficiency >= 90 ? "text-green-500" : "text-slate-400"} />}
                        />
                    </div>

                </div>
            </div>

            {/* Comparison Section */}
            <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Technical Comparison</h2>
                        <p className="text-slate-500 text-sm">PMSM vs FA-SynRM Performance Analysis</p>
                    </div>
                    <div className="flex gap-4 text-xs font-medium">
                         <span className="flex items-center gap-2 text-slate-500"><span className="w-2 h-2 rounded-full bg-slate-400"></span> Conventional</span>
                         <span className="flex items-center gap-2 text-blue-600"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Swadeshi</span>
                    </div>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="py-4 px-6 text-slate-500 font-semibold text-xs uppercase tracking-wider">Feature</th>
                                <th className="py-4 px-6 text-slate-900 font-semibold text-xs uppercase tracking-wider">PMSM (Conventional)</th>
                                <th className="py-4 px-6 text-blue-700 font-bold text-xs uppercase tracking-wider bg-blue-50/50">FA-SynRM (Swadeshi)</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-slate-100">
                            <ComparisonRow
                                feature="Magnet Material"
                                pmsm="NdFeB (Rare-Earth)"
                                swadeshi="Ferrite (Ceramic)"
                                highlight
                            />
                            <ComparisonRow
                                feature="Availability"
                                pmsm="Import Dependent (China)"
                                swadeshi="Globally Abundant"
                                highlight
                            />
                            <ComparisonRow
                                feature="Cost"
                                pmsm="$$$ High"
                                swadeshi="$$ Low - Medium"
                                highlight
                            />
                            <ComparisonRow
                                feature="Supply Chain Risk"
                                pmsm="High Risk"
                                swadeshi="Minimal Risk"
                                highlight
                            />
                            <ComparisonRow
                                feature="Efficiency"
                                pmsm="Excellent (95%+)"
                                swadeshi="Very Good (92-95%)"
                            />
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Styles for Animation Keyframes */}
            <style>{`
        @keyframes road-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes wheel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes car-bounce {
          from { transform: translateY(0); }
          to { transform: translateY(-2px); }
        }
        .bg-dashed-line {
          background: repeating-linear-gradient(90deg, transparent, transparent 30px, #FFFFFF 30px, #FFFFFF 70px);
        }
      `}</style>

        </motion.div>
    );
};

// --- Subcomponents ---

const ControlInput = ({ label, value, min, max, step, onChange, name }) => (
    <div>
        <div className="flex justify-between text-xs font-medium mb-2">
            <span className="text-slate-500">{label}</span>
            <span className="font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded">{value}</span>
        </div>
        <div className="flex items-center gap-4">
            <input
                type="range"
                name={name}
                min={min} max={max} step={step}
                value={value}
                onChange={onChange}
                className="flex-grow h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-500 transition-all"
            />
        </div>
    </div>
);

const MetricCard = ({ label, value, icon, isHighlight }) => (
    <div className={`p-6 rounded-xl border transition-all duration-300 ${isHighlight ? 'bg-green-50/50 border-green-200 shadow-sm' : 'bg-white border-slate-200 shadow-sm'}`}>
        <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>
            <div className={`p-2 rounded-lg ${isHighlight ? 'bg-green-100' : 'bg-slate-100'}`}>
                {icon}
            </div>
        </div>
        <div className={`text-3xl font-bold font-mono tracking-tight ${isHighlight ? 'text-green-700' : 'text-slate-900'}`}>
            {value}
        </div>
    </div>
);

const ComparisonRow = ({ feature, pmsm, swadeshi, highlight }) => (
    <tr className="hover:bg-slate-50 transition-colors group">
        <td className="py-4 px-6 text-slate-600 font-medium">{feature}</td>
        <td className="py-4 px-6 text-slate-500">{pmsm}</td>
        <td className={`py-4 px-6 font-semibold ${highlight ? 'text-blue-600' : 'text-slate-700'} bg-blue-50/30 group-hover:bg-blue-50/50 transition-colors`}>
            {swadeshi}
        </td>
    </tr>
);

export default MotorSimulation;
