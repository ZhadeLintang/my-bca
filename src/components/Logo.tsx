export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3 text-white">
      <div className="relative h-10 w-10 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-glow">
        <div className="absolute inset-0 rounded-3xl bg-white/10 border border-white/20" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-extrabold tracking-[0.18em]">B</span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold uppercase tracking-[0.3em]">my</span>
        <span className="text-xl font-bold tracking-[0.02em]">BCA</span>
      </div>
    </div>
  );
}
