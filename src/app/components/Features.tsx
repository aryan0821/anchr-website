'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

// Counter increment hook for the first feature
function useOrderCounter(isVisible: boolean) {
  const [count, setCount] = useState(47);
  
  useEffect(() => {
    if (!isVisible) return;
    
    const intervals = [
      setTimeout(() => setCount(48), 2500),  // First order
      setTimeout(() => setCount(49), 4500),  // Second order  
      setTimeout(() => setCount(50), 6500),  // Third order
    ];
    
    // Reset after animation cycle
    const resetTimeout = setTimeout(() => setCount(47), 8000);
    
    return () => {
      intervals.forEach(clearTimeout);
      clearTimeout(resetTimeout);
    };
  }, [isVisible]);
  
  return count;
}

export default function Features() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('features-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      title: "Unified Order Management",
      subtitle: "Multi-channel consolidation with zero errors",
      description: "Consolidate orders from all channels into one intelligent dashboard. Advanced routing ensures instant fulfillment while real-time tracking keeps everyone informed.",
      benefits: ["95% fewer processing errors", "Multi-channel sync", "Smart routing", "Complete tracking"],
      stats: { primary: "95%", secondary: "Error Reduction", tertiary: "vs manual processing" },
      mockup: (
        <div className="relative w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-cyan-500/20 p-8 rounded-2xl overflow-hidden">
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="h-full w-full" style={{
              backgroundImage: `
                linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px'
            }}></div>
          </div>
          
          {/* Header */}
          <div className="relative z-10 mb-8">
              <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2 text-center">
              Order Management Dashboard
              </h4>
            <p className="text-sm text-slate-400 text-center">Real-time multi-channel consolidation</p>
            </div>

          {/* Main Dashboard Interface */}
          <div className="relative z-10 space-y-6">
            {/* Live Order Stream */}
            <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-semibold text-slate-200">Live Order Stream</h5>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-slate-400">Live</span>
                </div>
              </div>
              
              {/* Order Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border-l-4 border-blue-400 transform transition-all hover:scale-[1.02]">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">Ocean View Restaurant</div>
                      <div className="text-xs text-slate-400">via Email • 2 minutes ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-emerald-400">$247.50</div>
                    <div className="text-xs text-slate-400">15 items</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border-l-4 border-purple-400 transform transition-all hover:scale-[1.02]">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">Harbor Bistro</div>
                      <div className="text-xs text-slate-400">via Chat • 5 minutes ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-emerald-400">$892.25</div>
                    <div className="text-xs text-slate-400">32 items</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border-l-4 border-green-400 transform transition-all hover:scale-[1.02]">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">Coastal Kitchen</div>
                      <div className="text-xs text-slate-400">via WhatsApp • 8 minutes ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-emerald-400">$156.75</div>
                    <div className="text-xs text-slate-400">8 items</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Channel Performance Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/60 rounded-xl p-4 border border-blue-500/20 backdrop-blur-sm text-center">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-blue-400 mb-1">127</div>
                <div className="text-xs text-slate-400">Email Orders</div>
            </div>

              <div className="bg-slate-800/60 rounded-xl p-4 border border-purple-500/20 backdrop-blur-sm text-center">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-purple-400 mb-1">89</div>
                <div className="text-xs text-slate-400">Chat Orders</div>
              </div>
              
              <div className="bg-slate-800/60 rounded-xl p-4 border border-green-500/20 backdrop-blur-sm text-center">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-green-400 mb-1">31</div>
                <div className="text-xs text-slate-400">WhatsApp</div>
              </div>
            </div>

            {/* Processing Status */}
            <div className="bg-slate-800/60 rounded-xl p-4 border border-emerald-500/20 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-emerald-400">98.7% Accuracy</div>
                  <div className="text-sm text-slate-400">2.3s average processing time</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-200">247</div>
                  <div className="text-xs text-slate-400">Orders processed today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "AI-Powered Procurement",
      subtitle: "Predictive ordering that never misses demand",
      description: "AI predicts demand spikes from weather, events, and trends. Automatically generates optimal purchase orders to maximize profit while minimizing waste.",
      benefits: ["40% less waste", "Demand forecasting", "Smart suppliers", "Weather intelligence"],
      stats: { primary: "40%", secondary: "Waste Reduction", tertiary: "through smart forecasting" },
      mockup: (
        <div className="bg-slate-800 border border-slate-600/30 p-8 shadow-xl relative overflow-hidden rounded-lg">
          {/* Subtle ambient glow */}
          <div className="absolute inset-0 bg-gradient-radial from-blue-500/5 via-transparent to-transparent"></div>
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-100 tracking-wide">Demand Intelligence</h3>
            <div className={`px-3 py-1.5 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-medium rounded-full ${isVisible ? 'animate-pulse' : ''}`}>
              Alert Active
            </div>
          </div>

          {/* Product Header */}
          <div className="mb-6">
            <h4 className="text-lg font-medium text-slate-200 mb-1">Atlantic Salmon</h4>
            <p className="text-sm text-slate-400">7-day demand forecast</p>
          </div>
            
          {/* Clean Graph Container */}
          <div className="relative h-32 bg-slate-900/30 rounded-xl border border-slate-700/50 p-6 mb-8">
            {/* Subtle grid */}
            <div className="absolute inset-6 opacity-10">
              <div className="h-full w-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(148, 163, 184, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(148, 163, 184, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '20px 16px'
              }}></div>
            </div>
            
            {/* Elegant Bar Chart */}
            <div className="relative h-full flex items-end justify-between px-2">
              <div className="flex items-end h-full w-full justify-between gap-2">
                <div className="h-1/4 w-3 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm shadow-sm"></div>
                <div className="h-2/5 w-3 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm shadow-sm"></div>
                <div className="h-3/5 w-3 bg-gradient-to-t from-cyan-400 to-cyan-300 rounded-t-sm shadow-sm"></div>
                <div className="h-full w-3 bg-gradient-to-t from-red-400 to-red-300 rounded-t-sm shadow-lg relative">
              </div>
                <div className="h-4/5 w-3 bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-sm shadow-sm"></div>
                <div className="h-1/2 w-3 bg-gradient-to-t from-cyan-400 to-cyan-300 rounded-t-sm shadow-sm"></div>
                <div className="h-1/3 w-3 bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm shadow-sm"></div>
              </div>
            </div>

            {/* Clean day labels */}
            <div className="flex justify-between text-xs text-slate-500 mt-4 px-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span className="text-red-400 font-medium">Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Clean AI Insight */}
          <div className="p-6 bg-slate-700/30 border border-slate-600/30 rounded-xl mb-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h5 className="font-medium text-slate-200 mb-1">Demand Spike Detected</h5>
                <p className="text-sm text-slate-400">Weather event + local festival driving increased demand</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold text-red-300">+85%</div>
                <div className="text-xs text-slate-500">increase</div>
              </div>
            </div>
            <div className="pt-3 border-t border-slate-600/30">
              <div className="flex items-center justify-between">
                <span className="text-sm text-emerald-400 font-medium">Recommended: 240 lbs</span>
                <span className="text-xs text-slate-400">Ocean Fresh Co.</span>
              </div>
            </div>
          </div>

          {/* Refined Action Button */}
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white py-4 px-6 font-medium transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
            Place Recommended Order
          </button>

          {/* Subtle top accent */}
          <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent ${isVisible ? 'animate-elegant-flow' : ''}`}></div>
        </div>
      )
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: "Smart Inventory Intelligence",
      subtitle: "Real-time optimization that prevents stockouts",
      description: "Monitor every SKU in real-time and predict stockouts before they happen. Optimize reorder points automatically based on velocity and seasonal patterns.",
      benefits: ["Zero stockouts", "30% lower costs", "Auto reordering", "Shortage alerts"],
      stats: { primary: "30%", secondary: "Cost Savings", tertiary: "in inventory carrying costs" },
      mockup: (
        <div className="bg-slate-900 border-4 border-blue-600/30 p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-blue-100 font-mono uppercase tracking-wider">INVENTORY STATUS</h3>
            <div className="text-right">
              <div className="text-4xl font-black text-blue-400 font-mono">98.5%</div>
              <div className="text-sm text-slate-400 mt-1 font-mono uppercase tracking-wider">FILL RATE</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-800 border-l-4 border-red-500 animate-fade-in" style={{animationDelay: '0.2s'}}>
              <div>
                <div className="font-bold text-blue-100 font-mono uppercase">ATLANTIC SALMON</div>
                <div className="text-sm text-slate-400 mt-1 font-mono">8 LBS REMAINING</div>
              </div>
              <div className="px-3 py-1 bg-red-500 text-white text-xs font-black font-mono uppercase animate-pulse">
                CRITICAL
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800 border-l-4 border-yellow-500 animate-fade-in" style={{animationDelay: '0.4s'}}>
              <div>
                <div className="font-bold text-blue-100 font-mono uppercase">ORGANIC SPINACH</div>
                <div className="text-sm text-slate-400 mt-1 font-mono">22 CASES REMAINING</div>
              </div>
              <div className="px-3 py-1 bg-yellow-500 text-slate-900 text-xs font-black font-mono uppercase">
                LOW
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800 border-l-4 border-green-500 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <div>
                <div className="font-bold text-blue-100 font-mono uppercase">FRESH PRODUCE</div>
                <div className="text-sm text-slate-400 mt-1 font-mono">485 ITEMS OPTIMAL</div>
              </div>
              <div className="px-3 py-1 bg-green-500 text-white text-xs font-black font-mono uppercase">
                GOOD
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      title: "Intelligent Customer Success",
      subtitle: "AI agents that build relationships and drive growth",
      description: "AI agents monitor customer patterns, identify at-risk accounts, and proactively reach out with personalized offers to maximize lifetime value.",
      benefits: ["50% better retention", "Proactive outreach", "Smart personalization", "24/7 coverage"],
      stats: { primary: "50%", secondary: "Retention Boost", tertiary: "through proactive care" },
            mockup: (
        <div className="bg-slate-900 border-4 border-blue-600/30 p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-blue-100 font-mono uppercase tracking-wider">AI ASSISTANT</h3>
          </div>
          
          <div className="space-y-4 mb-10">
            <div className="p-5 bg-slate-800 border-l-4 border-blue-400 animate-fade-in" style={{animationDelay: '0.2s'}}>
              <p className="text-blue-100 font-mono text-sm">
                HIGH-END SEAFOOD HASN'T PLACED USUAL ORDER. DRAFT MESSAGE FOR BOB?
              </p>
            </div>
            
            <div className="p-5 bg-slate-700 text-blue-100 ml-12 border-l-4 border-blue-400 animate-fade-in" style={{animationDelay: '0.4s'}}>
              <p className="font-mono text-sm uppercase">YES, PLEASE DRAFT</p>
            </div>
            
            <div className="p-5 bg-slate-800 border-l-4 border-slate-400 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <div className="text-sm text-slate-400 mb-3 font-bold font-mono uppercase">GENERATED MESSAGE:</div>
              <p className="text-slate-200 font-mono text-sm">
                "HEY BOB, NOTICED YOU DIDN'T PLACE REGULAR ORDER. BIG SHIPMENT ARRIVED. 20% OFF AVAILABLE. - JIM"
              </p>
            </div>
          </div>
          
          <div className="pt-8 border-t-4 border-slate-600 grid grid-cols-2 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-blue-100 mb-2 font-mono">12</div>
              <div className="text-base text-slate-400 font-mono uppercase tracking-wider">MESSAGES TODAY</div>
            </div>
            <div>
              <div className="text-4xl font-black text-blue-400 mb-2 font-mono">87%</div>
              <div className="text-base text-slate-400 font-mono uppercase tracking-wider">RESPONSE RATE</div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Conversational Business Intelligence",
      subtitle: "Ask any question, get instant insights",
      description: "Ask questions in plain English and get comprehensive reports with actionable insights across sales, inventory, and operations - all in seconds.",
      benefits: ["Instant answers", "Cross-platform data", "Natural language", "Auto insights"],
      stats: { primary: "2.3s", secondary: "Average Response", tertiary: "for complex analytics" },
      mockup: (
        <div className="bg-slate-900 border-4 border-blue-600/30 p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-blue-100 font-mono uppercase tracking-wider">BUSINESS INTELLIGENCE</h3>
            <div className="px-4 py-2 bg-blue-500 text-white text-xs font-black font-mono uppercase border-2 border-blue-400">
              GENERATED IN 1.8S
            </div>
          </div>
          
          <div className="mb-8">
            <div className="p-5 bg-slate-800 border-l-4 border-blue-400 mb-8 animate-fade-in-delayed">
              <p className="text-blue-100 font-mono text-sm uppercase">"WHICH CUSTOMERS DRIVING MOST PROFIT GROWTH THIS QUARTER?"</p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-6 bg-slate-800 border-4 border-blue-400 animate-fade-in" style={{animationDelay: '0.3s'}}>
                <div className="text-4xl font-black text-blue-400 mb-2 font-mono">+47%</div>
                <div className="text-base text-slate-400 font-mono uppercase tracking-wider">PROFIT GROWTH</div>
              </div>
              <div className="text-center p-6 bg-slate-800 border-4 border-slate-500 animate-fade-in" style={{animationDelay: '0.5s'}}>
                <div className="text-4xl font-black text-slate-300 mb-2 font-mono">12</div>
                <div className="text-base text-slate-400 font-mono uppercase tracking-wider">TOP CUSTOMERS</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-800 border-l-4 border-blue-400 animate-fade-in" style={{animationDelay: '0.7s'}}>
                <div>
                  <div className="font-bold text-blue-100 font-mono uppercase">OCEAN VIEW RESTAURANT</div>
                  <div className="text-sm text-slate-400 mt-1 font-mono">+$12,400 PROFIT</div>
                </div>
                <div className="text-2xl font-black text-blue-400 font-mono">+89%</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-800 border-l-4 border-slate-500 animate-fade-in" style={{animationDelay: '0.9s'}}>
                <div>
                  <div className="font-bold text-blue-100 font-mono uppercase">HARBOR BISTRO CHAIN</div>
                  <div className="text-sm text-slate-400 mt-1 font-mono">+$8,900 PROFIT</div>
                </div>
                <div className="text-2xl font-black text-slate-300 font-mono">+62%</div>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section 
      id="features-section" 
      className="pt-32 pb-32 lg:pt-40 lg:pb-40 bg-slate-50 -mt-4 relative overflow-hidden"
      aria-label="Product features and capabilities"
    >
      {/* Anchr Logo */}
      <div className="absolute top-8 left-8 z-10">
        <Image
          src="/Anchr_logo-black_on_transparent.png"
          alt="Anchr Logo"
          width={120}
          height={40}
          className="opacity-90"
        />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simplified Section Header */}
        <div className={`text-center mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.05]" style={{ fontFamily: 'var(--font-poppins)' }}>
            Built to keep everyone in the loop
          </h2>
          <p className="text-xl sm:text-2xl text-slate-700 max-w-3xl mx-auto leading-relaxed tracking-[0.01em]" style={{ fontFamily: 'var(--font-poppins)' }}>
            Instant updates across Slack, Teams, and email—before anyone needs to ask.
          </p>
        </div>

        {/* Clean Features Layout */}
        <div className={`space-y-32 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {features.map((feature, index) => (
            <div key={index} className="relative">
              <div className={`${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} flex flex-col lg:flex-row items-center gap-16 lg:gap-20`}>
              {/* Content Side */}
              <div className="flex-1 space-y-8">
                {/* Feature Header */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-slate-700 border border-red-500/30 flex items-center justify-center text-white shadow-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <div className="text-4xl font-extrabold text-slate-900" style={{ fontFamily: 'var(--font-poppins)' }}>
                        {feature.stats.primary}
                      </div>
                      <div className="text-sm text-red-600 tracking-wide" style={{ fontFamily: 'var(--font-poppins)' }}>
                        {feature.stats.secondary}
                      </div>
                    </div>
                  </div>
              
                  <h3 className="text-4xl font-extrabold text-slate-900 leading-tight tracking-tight" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {feature.title}
                  </h3>
                  
                  <p className="text-xl text-slate-700 leading-relaxed max-w-xl" style={{ fontFamily: 'var(--font-poppins)' }}>
                    {feature.description}
                  </p>
                </div>

                {/* Clean Benefits Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div 
                      key={benefitIndex}
                      className="flex items-center space-x-3 p-4 bg-white border border-slate-200 rounded-xl shadow-sm animate-fade-in"
                      style={{animationDelay: `${(benefitIndex + 1) * 0.1}s`}}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <span className="text-slate-800 text-sm" style={{ fontFamily: 'var(--font-poppins)' }}>
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Visual Side */}
              <div className="flex-1 w-full">
                <div className="modern-hover animate-fade-in-sequence" style={{animationDelay: '0.2s'}}>
                  {feature.mockup}
                </div>
              </div>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}