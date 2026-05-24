import { clsx } from '../utils/clsx';

export default function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={clsx('glass-card rounded-[2rem] p-6 shadow-glow', className)}>{children}</div>
  );
}
