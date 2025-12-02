import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Project from './pages/Project';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MotorSimulation from './pages/MotorSimulation';
import Comparison from './pages/Comparison';
import Motor3DViewer from './pages/Motor3DViewer';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <Navbar />
      <div className="pt-16 flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/3d-viewer" element={<Motor3DViewer />} />
            <Route path="/simulation" element={<MotorSimulation />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

