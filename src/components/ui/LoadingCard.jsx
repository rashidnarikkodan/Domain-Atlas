import Skeleton from './Skeleton';

const LoadingCard = ({ className = '', rows = 4, dense = false }) => (
  <div className={`glass-card relative overflow-hidden ${className}`}>
    <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-cyan-300/10 blur-3xl" />

    <div className="relative z-10 mb-6 flex items-center gap-3">
      <Skeleton className="h-11 w-11 rounded-2xl bg-cyan-300/10" />
      <Skeleton className="h-6 w-40 rounded-xl" />
    </div>

    <div className={`relative z-10 grid grid-cols-1 gap-4 ${dense ? 'md:grid-cols-2' : ''}`}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <Skeleton className="h-3 w-24 rounded-full" />
          <Skeleton className="mt-3 h-4 w-full rounded-full" />
          <Skeleton className="mt-2 h-4 w-3/4 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

export default LoadingCard;
