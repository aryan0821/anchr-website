'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b-2 border-red-500' 
        : 'bg-slate-900/90 backdrop-blur-sm border-b border-slate-700'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Anchr Logo */}
          <div className="flex items-center group">
            <Image
              src="/Anchr_logo-white_on_transparent.png"
              alt="Anchr Logo"
              width={120}
              height={40}
              className="opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white font-bold text-sm hover:text-red-400 transition-colors duration-200 relative group font-mono uppercase tracking-wider">
              SYSTEM
            </a>
            <a href="#services" className="text-slate-300 hover:text-white font-bold text-sm transition-colors duration-200 relative group font-mono uppercase tracking-wider">
              OPERATIONS
            </a>
            <a href="#about" className="text-slate-300 hover:text-white font-bold text-sm transition-colors duration-200 relative group font-mono uppercase tracking-wider">
              SPECS
            </a>
            <a href="#solutions" className="text-slate-300 hover:text-white font-bold text-sm transition-colors duration-200 relative group font-mono uppercase tracking-wider">
              MODULES
            </a>
            <a href="#contact" className="text-slate-300 hover:text-white font-bold text-sm transition-colors duration-200 relative group font-mono uppercase tracking-wider">
              SUPPORT
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              className="bg-red-600 hover:bg-red-700 focus:bg-red-700 border border-red-600 text-white px-6 py-2.5 font-black text-xs transition-all duration-300 shadow-md hover:shadow-lg font-mono uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              aria-label="Get a demo"
              type="button"
            >
              GET DEMO
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-white hover:text-red-400 hover:bg-slate-800 border border-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              type="button"
            >
              <div className="relative w-6 h-6">
                <span className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2.5' : 'translate-y-1'}`}></span>
                <span className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 translate-y-2.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 translate-y-2.5' : 'translate-y-4'}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="py-4 space-y-2 border-t-2 border-slate-700">
            <a href="#home" className="block px-4 py-3 text-white font-bold border-l-4 border-red-500 hover:bg-slate-800 hover:border-red-400 transition-colors font-mono uppercase tracking-wider">
              SYSTEM
            </a>
            <a href="#services" className="block px-4 py-3 text-slate-300 hover:text-white font-bold border-l-4 border-slate-600 hover:bg-slate-800 hover:border-red-500 transition-colors font-mono uppercase tracking-wider">
              OPERATIONS
            </a>
            <a href="#about" className="block px-4 py-3 text-slate-300 hover:text-white font-bold border-l-4 border-slate-600 hover:bg-slate-800 hover:border-red-500 transition-colors font-mono uppercase tracking-wider">
              SPECS
            </a>
            <a href="#solutions" className="block px-4 py-3 text-slate-300 hover:text-white font-bold border-l-4 border-slate-600 hover:bg-slate-800 hover:border-red-500 transition-colors font-mono uppercase tracking-wider">
              MODULES
            </a>
            <a href="#contact" className="block px-4 py-3 text-slate-300 hover:text-white font-bold border-l-4 border-slate-600 hover:bg-slate-800 hover:border-red-500 transition-colors font-mono uppercase tracking-wider">
              SUPPORT
            </a>
            <div className="pt-4 px-4">
              <button className="w-full bg-red-600 hover:bg-red-700 border-2 border-red-600 text-white px-6 py-3 font-black transition-all duration-300 font-mono uppercase tracking-wider">
                GET DEMO
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}