import { AnimatePresence, motion } from 'framer-motion';
import useAppStore from '../store/useStore';

export default function ToastManager() {
  const toasts = useAppStore((state) => state.toasts);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 sm:bottom-8">
      <div className="flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="pointer-events-auto rounded-3xl bg-slate-900/95 px-5 py-4 shadow-2xl shadow-slate-950/40 backdrop-blur-xl border border-white/10"
            >
              <p className="text-sm text-slate-100">{toast.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
