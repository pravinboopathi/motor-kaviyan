import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Lock, ArrowRight, Shield } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user'); // 'user' or 'admin'
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const success = login(username, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Left Side - Login Form */}
            <div className="flex flex-1 flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-white border-r border-slate-200">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    {/* Header */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
                                <Shield className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Swadeshi Drive</h2>
                        </div>
                        
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
                            Welcome back
                        </h1>
                        <p className="text-slate-500 mb-8">
                            Please enter your details to sign in.
                        </p>
                    </motion.div>

                    {/* Form */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mt-8"
                    >
                        <form onSubmit={handleLogin} className="space-y-6">
                            {/* Username/Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                    Username or Email
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        className="block w-full pl-10 rounded-lg border-slate-300 py-3 text-slate-900 shadow-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                                        placeholder="Enter your username"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        className="block w-full pl-10 rounded-lg border-slate-300 py-3 text-slate-900 shadow-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            {/* Role Selection */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Select Role</label>
                                <div className="grid grid-cols-2 gap-4 p-1 bg-slate-100 rounded-lg">
                                    {['user', 'admin'].map((r) => (
                                        <button
                                            key={r}
                                            type="button"
                                            onClick={() => setRole(r)}
                                            className={`py-2 px-4 rounded-md text-sm font-semibold capitalize transition-all duration-200 ${
                                                role === r
                                                    ? 'bg-white text-blue-600 shadow-sm'
                                                    : 'text-slate-500 hover:text-slate-700'
                                            }`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100 flex items-center gap-2"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                    {error}
                                </motion.div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="flex w-full justify-center items-center gap-2 rounded-lg bg-blue-600 py-3 px-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-600/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all duration-300 transform hover:-translate-y-0.5"
                            >
                                Sign in <ArrowRight className="w-4 h-4" />
                            </button>
                            
                            <div className="text-center mt-6">
                                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
                                    Forgot your password?
                                </a>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Background Image */}
            <div className="relative hidden w-0 flex-1 lg:block">
                <div
                    className="absolute inset-0 h-full w-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop')"
                    }}
                >
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-20 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">
                            Smart India Hackathon 2025
                        </div>
                        <h2 className="text-5xl font-bold leading-tight mb-6">
                            Next-Generation Motor Simulation Platform
                        </h2>
                        <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                            Empowering engineers and students with advanced tools for analyzing and optimizing rare-earth-free motor technologies.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Login;
