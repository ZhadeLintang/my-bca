import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { clsx } from '../utils/clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  showPasswordToggle?: boolean;
}

export default function InputField({ label, showPasswordToggle, type = 'text', className, ...props }: InputProps) {
  const [show, setShow] = useState(false);
  const isPassword = showPasswordToggle && type === 'password';
  return (
    <label className="block text-sm text-slate-200">
      <span className="mb-2 block font-medium text-slate-200/90">{label}</span>
      <div className="relative">
        <input
          type={isPassword ? (show ? 'text' : 'password') : type}
          className={clsx(
            'w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20',
            className,
          )}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        ) : null}
      </div>
    </label>
  );
}
