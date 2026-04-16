import { twMerge } from 'tailwind-merge';

const Card = ({ children, title, icon: Icon, className, delay = 0 }) => {
  return (
    <div className={twMerge('glass-card relative overflow-hidden', className, delay ? 'animate-[pulse_0.4s_ease-out]' : '')}>
      <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative z-10 mb-6 flex items-center gap-3">
        {Icon && (
          <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-2.5 text-cyan-100">
            <Icon size={20} />
          </div>
        )}
        <h3 className="text-lg font-bold tracking-tight text-white">{title}</h3>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Card;
