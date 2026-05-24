import { Moon, Sun, User, Lock, Bell } from 'lucide-react';
import { useState } from 'react';
import AppLayout from '../layouts/AppLayout';
import Button from '../components/Button';
import Card from '../components/Card';
import useAppStore from '../store/useStore';

export default function ProfilePage() {
  const user = useAppStore((state) => state.user);
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [password, setPassword] = useState('');
  const [notifications, setNotifications] = useState({ marketing: true, activity: true });

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-[2rem] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Profil</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Kelola akun dan keamanan Anda</h2>
              </div>
              <div className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm text-cyan-200">Terpercaya</div>
            </div>
            <p className="mt-4 max-w-2xl text-slate-400">Perbarui informasi profil, password, dan preferensi notifikasi kapan saja.</p>
          </Card>
          <Card className="rounded-[2rem] p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4 rounded-[1.75rem] bg-slate-900/80 p-4 text-slate-300">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                  <User size={24} />
                </div>
                <div>
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-sm text-slate-400">{user.email}</p>
                </div>
              </div>
              <div className="rounded-[1.75rem] bg-slate-950/80 p-4 text-slate-300">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Mode</p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm text-slate-200">
                    {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </div>
                  <button onClick={toggleTheme} className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">Toggle</button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="rounded-[2rem] p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Nama Lengkap
              <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Email
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
            </label>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Nomor Telepon
              <input value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Password Baru
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
            </label>
          </div>
          <Button className="mt-6">Simpan Perubahan</Button>
        </Card>

        <Card className="rounded-[2rem] p-6">
          <div className="grid gap-4">
            <div className="flex items-center justify-between rounded-[1.75rem] bg-slate-900/80 p-5">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Keamanan</p>
                <p className="mt-2 text-white">Ubah password dan akses dua faktor.</p>
              </div>
              <Lock className="text-cyan-300" />
            </div>
            <div className="flex items-center justify-between rounded-[1.75rem] bg-slate-900/80 p-5">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Notifikasi</p>
                <p className="mt-2 text-white">Atur preferensi email dan SMS.</p>
              </div>
              <Bell className="text-cyan-300" />
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
