import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'page' | 'grid' | 'card' | 'ambulance' | 'text';
}

export default function LoadingSkeleton({ className = '', variant = 'page' }: SkeletonProps) {
  const pulseClass = "animate-pulse bg-slate-200 rounded-xl";

  if (variant === 'text') {
    return (
      <div className={`space-y-2.5 ${className}`}>
        <div className={`h-4.5 w-3/4 ${pulseClass}`} />
        <div className={`h-4.5 w-5/6 ${pulseClass}`} />
        <div className={`h-4.5 w-2/3 ${pulseClass}`} />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`border border-slate-200 bg-white rounded-2xl p-6 space-y-5 ${className}`}>
        <div className={`aspect-video w-full ${pulseClass}`} />
        <div className="space-y-3">
          <div className={`h-6 w-1/3 ${pulseClass}`} />
          <div className={`h-4 w-5/6 ${pulseClass}`} />
          <div className={`h-4 w-4/6 ${pulseClass}`} />
        </div>
        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
          <div className={`h-4 w-1/4 ${pulseClass}`} />
          <div className={`h-8 w-24 ${pulseClass}`} />
        </div>
      </div>
    );
  }

  if (variant === 'ambulance') {
    return (
      <div className={`border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-sm space-y-6 p-6 ${className}`}>
        <div className="flex flex-col md:flex-row gap-6">
          <div className={`md:w-1/3 aspect-[4/3] rounded-xl ${pulseClass}`} />
          <div className="flex-1 space-y-4">
            <div className="flex justify-between items-center">
              <div className={`h-6 w-1/4 ${pulseClass}`} />
              <div className={`h-5 w-16 ${pulseClass}`} />
            </div>
            <div className={`h-8 w-1/2 ${pulseClass}`} />
            <div className="space-y-2">
              <div className={`h-4 w-full ${pulseClass}`} />
              <div className={`h-4 w-5/6 ${pulseClass}`} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${className}`}>
        {[1, 2, 3].map((n) => (
          <div key={`skel-grid-${n}`} className="border border-slate-200 bg-white rounded-2xl p-5 space-y-4">
            <div className={`aspect-[16/10] w-full ${pulseClass}`} />
            <div className="space-y-3">
              <div className={`h-5 w-1/4 ${pulseClass}`} />
              <div className={`h-6 w-3/4 ${pulseClass}`} />
              <div className={`h-4 w-5/6 ${pulseClass}`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default Full-Page Skeleton
  return (
    <div className={`space-y-12 pb-20 ${className}`}>
      {/* Banner Skeleton */}
      <div className="bg-slate-50 border-b border-slate-200 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center space-y-4">
          <div className={`h-4 w-28 ${pulseClass}`} />
          <div className={`h-10 w-80 md:w-96 ${pulseClass}`} />
          <div className={`h-4 w-120 max-w-full ${pulseClass}`} />
        </div>
      </div>

      {/* Page Content Grid Skeleton */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <div className={`h-5 w-32 ${pulseClass}`} />
          <div className={`h-8 w-64 ${pulseClass}`} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={`skel-page-${n}`} className="border border-slate-200 bg-white rounded-2xl p-5 space-y-4">
              <div className={`aspect-[16/10] w-full ${pulseClass}`} />
              <div className="space-y-3">
                <div className={`h-5 w-1/4 ${pulseClass}`} />
                <div className={`h-6 w-3/4 ${pulseClass}`} />
                <div className={`h-4 w-5/6 ${pulseClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
