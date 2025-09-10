'use client';

interface SkeletonCardProps {
  className?: string;
  showIcon?: boolean;
  lines?: number;
}

export default function SkeletonCard({ className = '', showIcon = true, lines = 3 }: SkeletonCardProps) {
  return (
    <div className={`bg-zinc-800 border-2 border-zinc-600 p-6 lg:p-8 animate-pulse ${className}`}>
      {/* Status indicator skeleton */}
      <div className="absolute top-4 right-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
        <div className="w-12 h-3 bg-zinc-600 rounded"></div>
      </div>
      
      {/* Icon skeleton */}
      {showIcon && (
        <div className="w-8 h-8 bg-zinc-600 rounded mb-4"></div>
      )}
      
      {/* Title skeleton */}
      <div className="w-3/4 h-6 bg-zinc-600 rounded mb-4"></div>
      
      {/* Content lines skeleton */}
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, index) => (
          <div 
            key={index}
            className={`h-4 bg-zinc-600 rounded ${
              index === lines - 1 ? 'w-2/3' : 'w-full'
            }`}
          ></div>
        ))}
      </div>
      
      {/* Bottom accent skeleton */}
      <div className="mt-4 flex items-center space-x-2">
        <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
        <div className="w-16 h-3 bg-zinc-600 rounded"></div>
      </div>
    </div>
  );
}
