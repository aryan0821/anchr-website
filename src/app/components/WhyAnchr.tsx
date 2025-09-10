'use client';

import { useEffect, useState } from 'react';

export default function WhyAnchr() {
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

    const section = document.getElementById('why-anchr-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Industry-Native AI",
      description: "From 'flats of strawberries' to 'boxes of clams,' our agents speak your language — not just database schemas.",
      icon: (
        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "Decisions, Not Dashboards",
      description: "Stop staring at charts. Our AI makes the decisions and takes the actions. You get results, not more reports to analyze.",
      icon: (
        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Food-Safe & Compliant",
      description: "Built-in compliance tracking keeps you audit-ready with automatic documentation and safety protocols.",
      icon: (
        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      id="why-anchr-section" 
      className="relative bg-white py-20 lg:py-32"
      aria-label="Why choose Anchr"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-16 lg:mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 font-mono uppercase tracking-tight">
            Why Choose Anchr?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
            Purpose-built for food distributors who demand more than basic software solutions
          </p>
        </div>

        {/* Hero Feature */}
        <div className={`mb-16 lg:mb-20 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="bg-slate-800 border-2 border-blue-500/30 p-12 lg:p-16 modern-hover relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-slate-500/10"></div>
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-5xl font-black text-blue-100 font-mono uppercase tracking-tight mb-6">
                Domain Fluency Built-In
              </h3>
              <p className="text-xl text-slate-300 leading-relaxed max-w-4xl mx-auto">
                From 'flats of strawberries' to 'boxes of clams,' our agents speak your language — not just database schemas.
              </p>
              <div className="flex items-center justify-center space-x-4 mt-8">
                <div className="w-3 h-3 bg-blue-400 animate-professional-glow"></div>
                <div className="text-sm font-bold text-slate-300 font-mono uppercase tracking-wider">INDUSTRY-NATIVE AI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className={`transform transition-all duration-1000 delay-${(index + 1) * 200} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
            >
              <div className="bg-slate-50 border-2 border-slate-200 p-8 lg:p-10 modern-hover relative group text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-slate-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon */}
                <div className="w-16 h-16 bg-slate-700 border border-blue-500/30 flex items-center justify-center mx-auto mb-6 modern-shadow">
                  {feature.icon}
                </div>
                
                {/* Content */}
                <h4 className="text-2xl font-black text-slate-900 mb-4 font-mono uppercase tracking-tight">
                  {feature.title}
                </h4>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
