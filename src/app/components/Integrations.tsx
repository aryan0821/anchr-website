'use client';

import { useEffect, useState, useRef } from 'react';

export default function Integrations() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('integrations-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  // Enhanced autoscroll effect with smooth looping
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let isPaused = false;
    const scrollSpeed = 1.5; // Increased speed for better visibility

    const autoScroll = () => {
      if (!isPaused && scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed;
        
        // Calculate the width of one set of integrations (half of total width since we duplicate)
        const singleSetWidth = scrollContainer.scrollWidth / 2;
        
        // Reset to beginning when we've scrolled one full set
        if (scrollContainer.scrollLeft >= singleSetWidth) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    // Start the animation after ensuring the component is visible and rendered
    const startAnimation = () => {
      if (isVisible && scrollContainer.scrollWidth > 0) {
        animationId = requestAnimationFrame(autoScroll);
      } else {
        // Retry if not ready yet
        setTimeout(startAnimation, 100);
      }
    };

    const timeoutId = setTimeout(startAnimation, 1000);

    // Pause on hover
    const handleMouseEnter = () => { isPaused = true; };
    const handleMouseLeave = () => { isPaused = false; };

    if (scrollContainer) {
      scrollContainer.addEventListener('mouseenter', handleMouseEnter);
      scrollContainer.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [isVisible]);

  const integrations = [
    {
      name: "Blue Yonder",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">Blue Yonder</span>
        </div>
      )
    },
    {
      name: "Sea Touch",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center relative">
            <div className="absolute inset-1 rounded-full border border-white/50"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">Sea Touch</span>
        </div>
      )
    },
    {
      name: "Aptean",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <div className="w-6 h-6 bg-orange-500 transform rotate-45 rounded-sm flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full transform -rotate-45"></div>
            </div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">Aptean</span>
        </div>
      )
    },
    {
      name: "Parity Factory",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-600 flex items-center justify-center relative">
            <div className="w-6 h-6 border-2 border-white flex items-center justify-center">
              <div className="w-2 h-2 bg-white"></div>
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-purple-400"></div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">Parity Factory</span>
        </div>
      )
    },
    {
      name: "HubSpot",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center relative">
            <div className="w-3 h-3 bg-white rounded-full"></div>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-300 rounded-full"></div>
            <div className="absolute -top-0.5 -right-0.5 w-0.5 h-3 bg-orange-300 transform rotate-45"></div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">HubSpot</span>
        </div>
      )
    },
    {
      name: "Salesforce",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 32 32" className="w-8 h-8 fill-blue-500">
              <path d="M8 16 Q10 12 14 14 Q16 10 20 14 Q22 12 26 16 Q24 20 20 18 Q18 22 14 18 Q12 20 8 16 Z"/>
            </svg>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">Salesforce</span>
        </div>
      )
    },
    {
      name: "NetSuite",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-600 rounded-md flex items-center justify-center">
            <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 bg-red-600 rounded-sm"></div>
            </div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">NetSuite</span>
        </div>
      )
    },
    {
      name: "SAP",
      logo: (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 flex items-center justify-center relative">
            <div className="w-6 h-6 border-2 border-white flex items-center justify-center">
              <div className="text-white text-xs font-black">S</div>
            </div>
          </div>
          <span className="text-zinc-400 text-lg font-medium font-mono uppercase">SAP</span>
        </div>
      )
    }
  ];

  return (
    <section id="integrations-section" className="pt-20 pb-24 bg-slate-900 -mt-8 relative">
      {/* Industrial Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Refined Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-6 py-3 bg-slate-800/90 border border-blue-500/30 mb-6 relative backdrop-blur-sm">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500/80"></div>
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-red-500/80"></div>
            <span className="text-zinc-100 text-xs font-bold tracking-widest uppercase font-mono">
              INTEGRATIONS
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-black text-zinc-100 mb-6 font-mono uppercase tracking-tight">
            No rip-and-replace.
          </h2>
          <p className="text-zinc-400/90 text-base font-medium font-mono leading-relaxed max-w-3xl mx-auto uppercase tracking-wide">
            ANCHR INTEGRATES SEAMLESSLY WITH YOUR ERP, CRM, AND OPS TOOLS
          </p>
        </div>

        {/* Autoscrolling Integration Display */}
        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} overflow-hidden w-full`}>
          <div 
            ref={scrollRef}
            className="flex items-center space-x-8 lg:space-x-12 overflow-x-auto pb-4"
            style={{ 
              scrollBehavior: 'auto', 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {/* First set of integrations */}
            {integrations.map((integration, index) => (
              <div 
                key={`first-${integration.name}`}
                className={`transform transition-all duration-1000 delay-${(index + 1) * 100} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} flex-shrink-0`}
              >
                <div className="group hover:scale-105 transition-all duration-300 cursor-pointer p-3 bg-slate-800/90 border border-blue-500/30 hover:border-blue-400 backdrop-blur-sm">
                  <div className="group-hover:brightness-110 transition-all duration-300">
                    {integration.logo}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless scrolling */}
            {integrations.map((integration, index) => (
              <div 
                key={`second-${integration.name}`}
                className={`transform transition-all duration-1000 delay-${(index + 1) * 100} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} flex-shrink-0`}
              >
                <div className="group hover:scale-105 transition-all duration-300 cursor-pointer p-3 bg-slate-800/90 border border-blue-500/30 hover:border-blue-400 backdrop-blur-sm">
                  <div className="group-hover:brightness-110 transition-all duration-300">
                    {integration.logo}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Refined bottom section */}
        <div className="mt-16 pt-6 border-t border-zinc-700/60">
          <div className="text-center">
            <p className="text-zinc-500/80 text-xs font-mono uppercase tracking-widest font-bold">
              SEAMLESS CONNECTION TO EXISTING SYSTEMS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
