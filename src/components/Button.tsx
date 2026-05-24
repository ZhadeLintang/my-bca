import { clsx } from '../utils/clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'secondary';
}

export default function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        'inline-flex items-center justify-center rounded-3xl px-5 py-3 text-sm font-semibold transition duration-300 ease-out shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-300/40',
        variant === 'primary' && 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 hover:brightness-110',
        variant === 'secondary' && 'bg-slate-900/80 text-white border border-white/10 hover:bg-slate-900',
        variant === 'ghost' && 'bg-white/10 text-white hover:bg-white/15',
        className,
      )}
    />
  );
}
