
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>Lumina AI</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Features</a>
            <a href="#demo" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Live Demo</a>
            <a href="#pricing" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Pricing</a>
            <a href="#about" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">About</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="px-5 py-2 text-slate-600 hover:text-slate-900 transition-colors font-semibold text-sm">
              Log In
            </button>
            <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg active:transform active:scale-95">
              Sign Up Free
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
