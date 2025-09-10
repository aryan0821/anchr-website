'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen bg-slate-900 flex items-center justify-center px-6 pt-32 pb-20">
      {/* Stylish contained video background */}
      <div className="absolute inset-x-16 top-24 bottom-12 z-0 rounded-[2rem] overflow-hidden shadow-2xl border border-slate-700/30">
        <div className="relative w-full h-full overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/Ml0mZ5E10w0?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playlist=Ml0mZ5E10w0&enablejsapi=0&start=0&playsinline=1&disablekb=1&fs=0&cc_load_policy=0&autohide=1&color=white&theme=dark"
            title="Anchr Background Video"
            className="absolute"
            style={{
              width: '120%',
              height: '120%',
              top: '-10%',
              left: '-10%',
              border: 'none',
              filter: 'brightness(0.95) contrast(1.05) saturate(1.15)',
              pointerEvents: 'none',
              transform: 'scale(1.1)'
            }}
            allow="autoplay; encrypted-media"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            frameBorder="0"
          />
        </div>
      </div>

      {/* Modern lighting effects (subtle gradient glows) */}
      <div className="absolute inset-x-16 top-24 bottom-12 z-[5] rounded-[2rem] pointer-events-none overflow-hidden">
        {/* Top-left cyan glow */}
        <div className="absolute -top-24 -left-16 w-[55%] h-[55%] bg-gradient-radial from-cyan-400/25 to-transparent blur-3xl mix-blend-screen"></div>
        {/* Bottom-right indigo glow */}
        <div className="absolute -bottom-20 -right-16 w-[55%] h-[55%] bg-gradient-radial from-indigo-500/25 to-transparent blur-3xl mix-blend-screen"></div>
        {/* Center highlight ring */}
        <div className="absolute inset-0 bg-gradient-conic from-transparent via-white/10 to-transparent opacity-60 blur-2xl" style={{maskImage:'radial-gradient(60% 45% at 50% 40%, black 40%, transparent 60%)', WebkitMaskImage:'radial-gradient(60% 45% at 50% 40%, black 40%, transparent 60%)'}}></div>
      </div>

      {/* Light card overlay so text can be dark over the video */}
      <div className="absolute inset-x-16 top-24 bottom-12 z-10 rounded-[2rem] bg-white/45 backdrop-blur-[3px]" />
      {/* Subtle soft edges */}
      <div className="absolute inset-x-16 top-24 bottom-12 z-10 rounded-[2rem] pointer-events-none" style={{
        background: 'radial-gradient(ellipse 85% 70% at 50% 35%, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.25) 70%, rgba(255,255,255,0.35) 100%)'
      }} />
      {/* Thin inner ring */}
      <div className="absolute inset-x-16 top-24 bottom-12 z-10 rounded-[2rem] pointer-events-none border border-white/30" />

      <div className="relative max-w-4xl mx-auto px-6 z-20">
        <div className="flex items-center justify-center text-center">
          <div className={`w-full transition-all duration-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="inline-flex items-center justify-center px-3 py-1.5 mb-7 rounded-full bg-white/50 text-slate-900/80 text-xs tracking-wide">
              AI-powered operations platform
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-poppins)' }}>
              Food Distribution
              <span className="block text-slate-900">Intelligence</span>
            </h1>

            <p className="max-w-3xl mx-auto mb-9 text-slate-800/95 text-lg sm:text-xl leading-relaxed tracking-[0.01em]">
              Automate planning, pricing, and fulfillment. One simple interface for every metric that matters.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button className="group inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-lg shadow-slate-900/10 hover:shadow-xl hover:bg-slate-800 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40">
                <span>Start free trial</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 11-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <button className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white/70 text-slate-900 text-sm font-semibold border border-slate-900/10 backdrop-blur hover:bg-white/90 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14v-4z"/>
                  <path d="M4 6a2 2 0 012-2h5a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"/>
                </svg>
                <span>Get demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}