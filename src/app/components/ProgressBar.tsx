'use client';

import { useEffect, useState } from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showPercentage?: boolean;
  label?: string;
  color?: 'green' | 'blue' | 'yellow' | 'red' | 'cyan';
}

export default function ProgressBar({ 
  value, 
  max = 100, 
  className = '', 
  showPercentage = true, 
  label,
  color = 'green' 
}: ProgressBarProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = Math.min((value / max) * 100, 100);

  const colorClasses = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    cyan: 'bg-cyan-500'
  };

  const glowClasses = {
    green: 'shadow-[0_0_10px_rgba(34,197,94,0.5)]',
    blue: 'shadow-[0_0_10px_rgba(59,130,246,0.5)]',
    yellow: 'shadow-[0_0_10px_rgba(234,179,8,0.5)]',
    red: 'shadow-[0_0_10px_rgba(239,68,68,0.5)]',
    cyan: 'shadow-[0_0_10px_rgba(6,182,212,0.5)]'
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={`${className}`}>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-zinc-300 text-sm font-mono uppercase tracking-wider">{label}</span>
          {showPercentage && (
            <span className="text-zinc-100 text-sm font-mono font-black">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      
      <div className="relative">
        {/* Background */}
        <div className="w-full h-2 bg-zinc-700 border border-zinc-600 overflow-hidden">
          {/* Progress fill */}
          <div 
            className={`h-full ${colorClasses[color]} ${glowClasses[color]} transition-all duration-1000 ease-out relative overflow-hidden`}
            style={{ width: `${animatedValue}%` }}
          >
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
        
        {/* Industrial markers */}
        <div className="absolute top-0 left-0 w-full h-2 pointer-events-none">
          {[25, 50, 75].map((mark) => (
            <div 
              key={mark}
              className="absolute top-0 w-px h-full bg-zinc-500 opacity-50"
              style={{ left: `${mark}%` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
