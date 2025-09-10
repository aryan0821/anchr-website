'use client';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div className="relative">
        {/* Main spinner */}
        <div className="w-full h-full border-2 border-zinc-600 border-t-zinc-300 rounded-full animate-spin"></div>
        
        {/* Industrial accent */}
        <div className="absolute top-0 right-0 w-1 h-1 bg-yellow-400 animate-pulse"></div>
      </div>
    </div>
  );
}
