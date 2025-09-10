'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('footer-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer 
      id="footer-section" 
      className="relative bg-zinc-900 py-12 lg:py-16 overflow-hidden border-t-4 border-red-600"
      aria-label="Footer"
    >
      {/* Industrial Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Subtle lighting effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-600/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0">
            
            {/* Logo and Company Info */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-4 lg:space-y-0 lg:space-x-12">
              <div className="flex items-center group">
                <div className="relative">
                  <div className="w-12 h-12 bg-zinc-700 border-2 border-zinc-500 flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 relative">
                    <svg className="w-6 h-6 text-zinc-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                    {/* Subtle accent */}
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 opacity-80"></div>
                  </div>
                </div>
                <span className="ml-4 text-2xl font-black text-zinc-100 tracking-wide font-mono uppercase">ANCHR</span>
              </div>
              
              <div className="text-center lg:text-left">
                <p className="text-zinc-400 text-sm font-mono uppercase tracking-wider">
                  © 2025 Anchr, Inc. All rights reserved.
                </p>
              </div>
            </div>

            {/* Links and Status */}
            <div className="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-12">
              
              {/* Footer Links */}
              <div className="flex items-center space-x-8">
                <a 
                  href="#privacy" 
                  className="text-zinc-400 hover:text-zinc-100 text-sm font-mono uppercase tracking-wider transition-colors duration-200 border-b border-transparent hover:border-zinc-500"
                >
                  Privacy Policy
                </a>
                <a 
                  href="#terms" 
                  className="text-zinc-400 hover:text-zinc-100 text-sm font-mono uppercase tracking-wider transition-colors duration-200 border-b border-transparent hover:border-zinc-500"
                >
                  Terms of Service
                </a>
              </div>

              {/* System Status */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
