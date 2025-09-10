'use client';

import { useEffect, useState } from 'react';

export default function Contact() {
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

    const section = document.getElementById('contact-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="contact-section" 
      className="relative bg-zinc-100 py-20 lg:py-32 overflow-hidden"
      aria-label="Contact us"
    >
      {/* Industrial Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Subtle lighting effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-zinc-300/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-400/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-400/30 to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-12 lg:mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-6 py-3 bg-zinc-800 border-2 border-zinc-600 mb-8 relative">
            {/* Warning stripes */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 opacity-80"></div>
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500 opacity-80"></div>
            <span className="text-zinc-100 text-xs font-bold tracking-widest uppercase font-mono">
              CONTACT US
            </span>
          </div>
          
          <h2 className="text-3xl lg:text-5xl xl:text-6xl font-black text-zinc-800 mb-8 font-mono uppercase tracking-tight leading-tight">
            Ready to Transform Your<br />
            <span className="text-zinc-700">Food Distribution Business?</span>
          </h2>
          
          <p className="text-zinc-600 text-lg lg:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
            Join the food distributors who have streamlined their operations and grown their business with Anchr.
          </p>
        </div>

        {/* CTA Container */}
        <div className={`text-center transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="bg-zinc-800 border-4 border-zinc-600 p-12 lg:p-16 shadow-2xl relative overflow-hidden industrial-hover group">
            {/* Industrial corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-blue-500 opacity-60"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-blue-500 opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-blue-500 opacity-60"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-blue-500 opacity-60"></div>
            
            {/* Lighting effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-scan-horizontal"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent animate-scan-horizontal-delayed"></div>
            
            <div className="relative z-10">
              <button 
                type="button"
                aria-label="Schedule demo of food distribution automation"
                className="bg-blue-600 hover:bg-blue-500 text-zinc-100 px-12 py-6 border-2 border-blue-500 font-black text-xl lg:text-2xl transition-all duration-300 shadow-xl hover:shadow-2xl font-mono tracking-wider uppercase group/btn relative overflow-hidden"
              >
                {/* Button lighting effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-transparent to-blue-400/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center justify-center">
                  GET DEMO
                  <svg className="w-6 h-6 ml-4 group-hover/btn:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
              
              {/* Status indicators */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
