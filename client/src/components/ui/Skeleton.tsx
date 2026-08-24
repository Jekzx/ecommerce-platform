import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-slate-800/80 rounded-lg ${className}`}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col gap-4 overflow-hidden">
      <Skeleton className="w-full h-56 rounded-xl" />
      <div className="flex justify-between items-center">
        <Skeleton className="w-20 h-5 rounded-full" />
        <Skeleton className="w-12 h-4 rounded-md" />
      </div>
      <Skeleton className="w-3/4 h-5 rounded-md" />
      <Skeleton className="w-full h-10 rounded-md" />
      <div className="mt-auto pt-3 border-t border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <Skeleton className="w-16 h-3 rounded" />
          <Skeleton className="w-24 h-6 rounded" />
        </div>
        <Skeleton className="w-28 h-10 rounded-xl" />
      </div>
    </div>
  );
};

export const MetricCardSkeleton: React.FC = () => {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <Skeleton className="w-24 h-4 rounded" />
        <Skeleton className="w-10 h-10 rounded-xl" />
      </div>
      <Skeleton className="w-36 h-8 rounded" />
      <Skeleton className="w-28 h-4 rounded" />
    </div>
  );
};
