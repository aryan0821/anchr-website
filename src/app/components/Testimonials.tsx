'use client';

import { useEffect, useState, useRef } from 'react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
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

    const section = document.getElementById('testimonials-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  // Check scroll position for arrow visibility
  const checkScrollPosition = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    setCanScrollLeft(scrollContainer.scrollLeft > 0);
    setCanScrollRight(
      scrollContainer.scrollLeft < (scrollContainer.scrollWidth - scrollContainer.clientWidth)
    );
  };

  // Manual scroll functions
  const scrollLeft = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    
    const cardWidth = 384 + 48; // w-96 + gap
    scrollContainer.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  };

  const scrollRight = () => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    
    const cardWidth = 384 + 48; // w-96 + gap
    scrollContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
  };

  // Auto-scroll testimonials (slowed down)
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let isPaused = false;
    const scrollSpeed = 0.3; // Reduced from 0.8 to 0.3

    const autoScroll = () => {
      if (!isPaused && scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed;
        
        // Calculate the width of one set of testimonials (half of total width since we duplicate)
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

    const timeoutId = setTimeout(startAnimation, 1500);

    // Pause on hover and update scroll position
    const handleMouseEnter = () => { isPaused = true; };
    const handleMouseLeave = () => { isPaused = false; };
    const handleScroll = () => { checkScrollPosition(); };

    if (scrollContainer) {
      scrollContainer.addEventListener('mouseenter', handleMouseEnter);
      scrollContainer.addEventListener('mouseleave', handleMouseLeave);
      scrollContainer.addEventListener('scroll', handleScroll);
      
      // Initial check
      checkScrollPosition();
    }

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isVisible]);

  const testimonials = [
    {
      quote: "Since switching to Anchr, my team spends less time on data entry. Sales is back on the road, procurement's planning ahead.",
      name: "Mike Moniz",
      title: "CEO at Wulf's Fish",
      initials: "MM"
    },
    {
      quote: "We were spending 40+ hours a week manually logging orders. Since bringing in Anchr, we're cutting that in half.",
      name: "Bill Weiss",
      title: "President & VP of Sales at Wulf's Fish",
      initials: "BW"
    },
    {
      quote: "The lack of inventory hamstrings the sales team. Anchr accelerates the path to fulfillment end-to-end.",
      name: "Bekah Angoff",
      title: "Head of Procurement at Wulf's Fish",
      initials: "BA"
    }
  ];

  return (
    <section 
      id="testimonials-section" 
      className="relative bg-slate-800 py-20 lg:py-32 overflow-hidden"
      aria-label="Customer testimonials"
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
        <div className="absolute inset-0 bg-gradient-radial from-zinc-700/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-500/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-500/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-16 lg:mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center px-6 py-3 bg-slate-700 border-2 border-blue-500/30 mb-8 relative">
            {/* Warning stripes */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-400 opacity-80"></div>
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-green-400 opacity-80"></div>
            <span className="text-zinc-300 text-xs font-bold tracking-widest uppercase font-mono">
              FIELD REPORTS
            </span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-black text-zinc-100 mb-6 font-mono uppercase tracking-tight">
            WHAT DISTRIBUTORS SAY
          </h2>
          <p className="text-zinc-400/90 text-lg font-medium font-mono leading-relaxed max-w-3xl mx-auto uppercase tracking-wide">
            REAL RESULTS FROM FOOD DISTRIBUTION OPERATIONS
          </p>
        </div>

        {/* Scrolling Testimonials with Navigation */}
        <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} relative`}>
          {/* Navigation Arrows */}
          <button
            onClick={scrollLeft}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-slate-700 border-2 border-blue-500/30 flex items-center justify-center text-blue-100 hover:bg-slate-600 focus:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 modern-shadow ${!canScrollLeft ? 'opacity-50 cursor-not-allowed' : 'modern-hover'}`}
            disabled={!canScrollLeft}
            aria-label="Scroll testimonials left"
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-slate-700 border-2 border-blue-500/30 flex items-center justify-center text-blue-100 hover:bg-slate-600 focus:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 modern-shadow ${!canScrollRight ? 'opacity-50 cursor-not-allowed' : 'modern-hover'}`}
            disabled={!canScrollRight}
            aria-label="Scroll testimonials right"
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Testimonials Container */}
          <div className="overflow-hidden w-full px-16">
            <div 
              ref={scrollRef}
              className="flex items-stretch space-x-8 lg:space-x-12 overflow-x-auto pb-4"
              style={{ 
                scrollBehavior: 'auto', 
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
            {/* First set of testimonials */}
            {testimonials.map((testimonial, index) => (
              <div 
                key={`first-${testimonial.name}`}
                className="flex-shrink-0 w-80 lg:w-96"
              >
                <div className="bg-slate-700 border-2 border-blue-500/30 p-8 lg:p-10 h-full modern-hover relative group overflow-hidden">
                  {/* Card lighting effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-zinc-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-400/30 blur-sm group-hover:bg-green-400/50 transition-all duration-500"></div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-400/30 blur-sm group-hover:bg-blue-400/50 transition-all duration-500"></div>
                  
                  {/* Status indicator */}
                  <div className="absolute top-4 right-4 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 animate-industrial-glow"></div>
                    <div className="text-xs font-bold text-zinc-400 font-mono uppercase">VERIFIED</div>
                  </div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Quote */}
                    <div className="mb-8 flex-grow">
                      <div className="text-2xl text-zinc-400 mb-4 font-mono">"</div>
                      <p className="text-zinc-200 text-lg leading-relaxed font-medium">
                        {testimonial.quote}
                      </p>
                      <div className="text-2xl text-zinc-400 font-mono text-right">"</div>
                    </div>
                    
                    {/* Author */}
                    <div className="flex items-center space-x-4 pt-6 border-t border-zinc-600">
                      <div className="w-12 h-12 bg-slate-600 border-2 border-blue-500/30 flex items-center justify-center">
                        <span className="text-zinc-100 font-black text-sm font-mono">
                          {testimonial.initials}
                        </span>
                      </div>
                      <div>
                        <div className="text-zinc-100 font-bold text-lg font-mono uppercase tracking-wide">
                          {testimonial.name}
                        </div>
                        <div className="text-zinc-400 text-sm font-mono uppercase tracking-wider">
                          {testimonial.title}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => (
              <div 
                key={`second-${testimonial.name}`}
                className="flex-shrink-0 w-80 lg:w-96"
              >
                <div className="bg-slate-700 border-2 border-blue-500/30 p-8 lg:p-10 h-full modern-hover relative group overflow-hidden">
                  {/* Card lighting effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-zinc-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute -top-1 -left-1 w-3 h-3 bg-green-400/30 blur-sm group-hover:bg-green-400/50 transition-all duration-500"></div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-400/30 blur-sm group-hover:bg-blue-400/50 transition-all duration-500"></div>
                  
                  {/* Status indicator */}
                  <div className="absolute top-4 right-4 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 animate-industrial-glow"></div>
                    <div className="text-xs font-bold text-zinc-400 font-mono uppercase">VERIFIED</div>
                  </div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Quote */}
                    <div className="mb-8 flex-grow">
                      <div className="text-2xl text-zinc-400 mb-4 font-mono">"</div>
                      <p className="text-zinc-200 text-lg leading-relaxed font-medium">
                        {testimonial.quote}
                      </p>
                      <div className="text-2xl text-zinc-400 font-mono text-right">"</div>
                    </div>
                    
                    {/* Author */}
                    <div className="flex items-center space-x-4 pt-6 border-t border-zinc-600">
                      <div className="w-12 h-12 bg-slate-600 border-2 border-blue-500/30 flex items-center justify-center">
                        <span className="text-zinc-100 font-black text-sm font-mono">
                          {testimonial.initials}
                        </span>
                      </div>
                      <div>
                        <div className="text-zinc-100 font-bold text-lg font-mono uppercase tracking-wide">
                          {testimonial.name}
                        </div>
                        <div className="text-zinc-400 text-sm font-mono uppercase tracking-wider">
                          {testimonial.title}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
