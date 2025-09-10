'use client';

import { useEffect, useState } from 'react';

export default function BottomLine() {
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

    const section = document.getElementById('bottom-line-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const keyMetrics = [
    {
      metric: "75%",
      label: "More Profit",
      description: "Through smart pricing and waste reduction"
    },
    {
      metric: "40+",
      label: "Hours Saved",
      description: "Per week through automation"
    },
    {
      metric: "99%",
      label: "Fewer Errors",
      description: "Reliable operations you can trust"
    }
  ];

  return (
    <section 
      id="bottom-line-section" 
      className="relative bg-slate-900 py-20 lg:py-32 overflow-hidden"
      aria-label="Bottom line benefits"
    >
      {/* Animated Lighting Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle ambient glow */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-500/5 via-transparent to-transparent animate-pulse-slow"></div>
      </div>

      {/* Industrial Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Clean dividers */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-16 lg:mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-4xl lg:text-6xl font-black text-blue-100 mb-6 font-mono uppercase tracking-tight">
            The Bottom Line
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
            Real results that matter to your business
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
            {keyMetrics.map((metric, index) => (
              <div 
                key={metric.label}
                className={`transform transition-all duration-1000 delay-${(index + 1) * 200} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
              >
                <div className="bg-slate-800 border-2 border-blue-500/30 p-8 lg:p-10 modern-hover relative group text-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-slate-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Metric Display */}
                  <div className="mb-6">
                    <div className="text-5xl lg:text-6xl font-black text-blue-400 font-mono tracking-tight mb-2">
                      {metric.metric}
                    </div>
                    <div className="text-xl font-bold text-blue-100 font-mono uppercase tracking-wider">
                      {metric.label}
                    </div>
                  </div>
                  
                  <p className="text-slate-400 font-medium leading-relaxed">
                    {metric.description}
                  </p>
                  
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Simple Value Proposition */}
          <div className="text-center">
            <div className="bg-slate-800 border-2 border-blue-500/30 p-12 lg:p-16 modern-hover relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-slate-500/5"></div>
              <div className="relative z-10">
                <h3 className="text-3xl lg:text-5xl font-black text-blue-100 mb-8 font-mono uppercase tracking-tight leading-tight">
                  Better Operations.<br />
                  <span className="text-slate-300">Better Results.</span>
                </h3>
                <p className="text-xl text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed">
                  Stop fighting fires and start running a distribution business that actually works for you.
                </p>
              </div>
            </div>
          </div>


          {/* Call to Action */}
          <div className={`text-center mt-16 lg:mt-20 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <button 
              type="button"
              aria-label="Get demo of food distribution automation"
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 border-2 border-blue-500 font-black text-lg transition-all duration-300 shadow-xl hover:shadow-2xl font-mono tracking-wider uppercase group"
            >
              <span className="flex items-center justify-center">
                GET DEMO
                <svg className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
