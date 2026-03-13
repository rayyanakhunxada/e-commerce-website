export default function Skeleton({ className = '', variant = 'rect' }) {
  const baseClasses = 'skeleton-shimmer rounded-lg';

  if (variant === 'circle') {
    return <div className={`${baseClasses} rounded-full ${className}`} />;
  }

  if (variant === 'text') {
    return <div className={`${baseClasses} h-4 ${className}`} />;
  }

  return <div className={`${baseClasses} ${className}`} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="skeleton-shimmer h-64 w-full" />
      <div className="p-5 space-y-3">
        <div className="skeleton-shimmer h-4 w-3/4 rounded" />
        <div className="skeleton-shimmer h-4 w-1/2 rounded" />
        <div className="flex justify-between items-center pt-2">
          <div className="skeleton-shimmer h-6 w-20 rounded" />
          <div className="skeleton-shimmer h-10 w-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
