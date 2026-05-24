import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, ListChecks, RefreshCcw, User, ShieldCheck, CreditCard, QrCode } from 'lucide-react';
import Logo from '../components/Logo';
import useAppStore from '../store/useStore';

const navItems = [
  { title: 'Dashboard', path: '/dashboard', icon: Home },
  { title: 'Transfer', path: '/transfer', icon: RefreshCcw },
  { title: 'QRIS', path: '/qris', icon: QrCode },
  { title: 'Profile', path: '/profile', icon: User },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const user = useAppStore((state) => state.user);
  const logout = useAppStore((state) => state.logout);

  return (
    <div className="relative overflow-hidden pb-24 lg:pb-0">
      <div className="pointer-events-none absolute -left-20 top-0 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 top-16 h-[320px] w-[320px] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="grid min-h-screen gap-8 px-4 py-6 lg:grid-cols-[320px_1fr] lg:px-8 xl:px-12">
        <aside className="glass-card flex flex-col justify-between gap-8 overflow-hidden rounded-[2rem] border border-white/10 p-6 shadow-glow lg:h-[calc(100vh-64px)]">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <Logo />
              <span className="rounded-full bg-slate-900/80 px-4 py-2 text-[0.8rem] font-semibold text-cyan-300">Premium</span>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-950/70 p-5">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 p-2 text-slate-950">
                  <ShieldCheck />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Akun</p>
                  <p className="text-lg font-semibold">{user.name}</p>
                </div>
              </div>
              <div className="grid gap-1">
                <span className="text-xs uppercase tracking-[0.24em] text-slate-400">No. Rekening</span>
                <p className="text-sm font-semibold">{user.account}</p>
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                    active ? 'bg-gradient-to-r from-cyan-400/20 to-blue-500/20 text-cyan-200' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  {item.title}
                </NavLink>
              );
            })}
          </nav>

          <div className="space-y-4">
            <button onClick={logout} className="w-full rounded-3xl bg-slate-900/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900">
              Keluar
            </button>
            <p className="text-xs leading-5 text-slate-500">myBCA adalah pengalaman perbankan digital premium dengan keamanan dan layanan cepat.</p>
          </div>
        </aside>

        <section className="space-y-8">
          <header className="flex items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-glow backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Selamat datang</p>
              <h1 className="text-2xl font-semibold">Dashboard Keuangan</h1>
            </div>
            <div className="hidden items-center gap-3 rounded-3xl bg-slate-900/70 px-4 py-3 text-sm text-slate-300 lg:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Status Aman
            </div>
          </header>
          {children}
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 block bg-slate-950/80 p-4 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-4 gap-3 rounded-[2rem] bg-slate-900/90 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1 rounded-3xl px-2 py-3 text-[0.7rem] transition ${
                  active ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Icon size={18} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
