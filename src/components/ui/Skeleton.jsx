import { twMerge } from 'tailwind-merge';

const Skeleton = ({ className, height = 'h-4', width = 'w-full' }) => {
  return (
    <div 
      className={twMerge(
        "animate-pulse rounded-lg bg-white/8",
        height,
        width,
        className
      )}
      style={{
        animationDuration: '1.5s'
      }}
    />
  );
};

export default Skeleton;
