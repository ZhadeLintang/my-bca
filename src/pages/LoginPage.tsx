import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/Button';
import InputField from '../components/InputField';
import Logo from '../components/Logo';
import useAppStore from '../store/useStore';

export default function LoginPage() {
  const [email, setEmail] = useState('nadia@mybca.co.id');
  const [account, setAccount] = useState('1234 5678 9012 3456');
  const [remember, setRemember] = useState(true);
  const login = useAppStore((state) => state.login);
  const isLoading = useAppStore((state) => state.isLoading);
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    login(email, account);
    setTimeout(() => navigate('/dashboard'), 550);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-950 to-slate-950 opacity-95" />
      <div className="pointer-events-none absolute -left-16 top-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-3 text-sm text-cyan-200 backdrop-blur-xl">
              <ShieldCheck size={18} />
              Login aman dengan myBCA
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">Masuk ke pengalaman banking digital yang elegan, modern, dan penuh keamanan.</h1>
            <p className="max-w-xl text-slate-300">Tersedia untuk desktop, tablet, dan mobile. Nikmati tampilan premium serta transaksi berjalan mulus setiap saat.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Opsi Cepat</p>
                <p className="mt-4 text-lg font-semibold text-white">Login dengan rekening atau email</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Keamanan</p>
                <p className="mt-4 text-lg font-semibold text-white">Autentikasi dua langkah dan session storage.</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-[2.5rem] border border-white/10 p-8 shadow-glow backdrop-blur-xl"
          >
            <div className="mb-8 flex items-center justify-between gap-3">
              <div>
                <Logo />
                <p className="mt-4 max-w-sm text-sm text-slate-300">Masuk ke akun myBCA Anda dan mulai kelola keuangan dengan stylish.</p>
              </div>
              <span className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm text-cyan-300">Banking</span>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <InputField label="Email / No. Rekening" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="example@mybca.co.id" />
              <InputField label="Password" type="password" showPasswordToggle placeholder="Masukkan password" />
              <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 rounded border-white/10 bg-slate-900 text-cyan-400" />
                  Remember me
                </label>
                <Link to="/" className="text-cyan-300 hover:text-cyan-100">Lupa password?</Link>
              </div>
              <Button type="submit" className="w-full">{isLoading ? 'Memuat...' : 'Masuk ke myBCA'}</Button>
            </form>
            <div className="mt-6 rounded-[2rem] border border-white/10 bg-slate-900/60 p-4 text-center text-sm text-slate-400">
              Belum punya akun?{' '}
              <Link to="/" className="font-semibold text-cyan-300 hover:text-cyan-200">
                Daftar sekarang <ArrowRight size={14} className="inline-block" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
