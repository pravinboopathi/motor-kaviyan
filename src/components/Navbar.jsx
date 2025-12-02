import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuth();

    const navLinks = [
        { name: 'HOME', path: '/' },
        { name: 'ABOUT', path: '/about' },
        { name: 'PROJECT', path: '/project' },
        { name: '3D VIEWER', path: '/3d-viewer' },
        { name: 'SIMULATION', path: '/simulation' },
        { name: 'COMPARISON', path: '/comparison' },
    ];

    const handleLogout = () => {
        logout();
        setShowDropdown(false);
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-[#0066cc] rounded-full flex items-center justify-center">
                            <div className="w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <span className="text-xl font-bold">
                            <span className="text-[#0066cc]">SWADESHI</span> <span className="text-gray-900">DRIVE</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors ${
                                    isActive(link.path)
                                        ? 'text-gray-900'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        
                        {/* Login/Dashboard */}
                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="px-4 py-2 border border-[#0066cc] text-[#0066cc] text-sm font-medium hover:bg-blue-50 transition-colors rounded-sm"
                                >
                                    DASHBOARD
                                </button>

                                {showDropdown && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-sm">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-semibold text-gray-900">Admin</p>
                                            <p className="text-xs text-gray-500">Logged in</p>
                                        </div>
                                        <Link
                                            to="/dashboard"
                                            onClick={() => setShowDropdown(false)}
                                            className="block w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-50"
                                        >
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full px-4 py-2 text-sm text-left text-red-600 hover:bg-gray-50"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login">
                                <button className="px-6 py-2 border border-[#0066cc] text-[#0066cc] text-sm font-medium hover:bg-blue-50 transition-colors rounded-sm">
                                    LOGIN
                                </button>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200">
                    <div className="px-6 py-4 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`block py-2 text-sm font-medium ${
                                    isActive(link.path)
                                        ? 'text-gray-900'
                                        : 'text-gray-600'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    onClick={() => setIsOpen(false)}
                                    className="block py-2 text-sm text-gray-600 font-medium"
                                >
                                    DASHBOARD
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left py-2 text-sm text-red-600 font-medium"
                                >
                                    LOGOUT
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="block py-2 text-sm text-[#0066cc] font-medium"
                            >
                                LOGIN
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
