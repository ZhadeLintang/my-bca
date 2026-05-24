import { Activity, ArrowRight, CreditCard, DollarSign, Filter, Search, ShieldCheck, Sparkles, Users, Wallet } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useMemo } from 'react';
import AppLayout from '../layouts/AppLayout';
import Button from '../components/Button';
import Card from '../components/Card';
import { transactions } from '../data/mock';
import useAppStore from '../store/useStore';
import { formatAccount } from '../utils/format';

const chartData = [
  { month: 'Jan', amount: 7500000 },
  { month: 'Feb', amount: 8200000 },
  { month: 'Mar', amount: 9100000 },
  { month: 'Apr', amount: 8600000 },
  { month: 'May', amount: 9800000 },
  { month: 'Jun', amount: 10300000 },
];

const quickActions = [
  { label: 'Transfer', icon: ArrowRight, path: '/transfer' },
  { label: 'QRIS', icon: CreditCard, path: '/qris' },
  { label: 'Top Up', icon: DollarSign, path: '/transfer' },
  { label: 'Bayar Tagihan', icon: Sparkles, path: '/transfer' },
];

export default function DashboardPage() {
  const searchQuery = useAppStore((state) => state.searchQuery);
  const filterCategory = useAppStore((state) => state.filterCategory);
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);
  const setFilterCategory = useAppStore((state) => state.setFilterCategory);
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesQuery = tx.title.toLowerCase().includes(searchQuery.toLowerCase()) || tx.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || tx.category === filterCategory;
      return matchesQuery && matchesCategory;
    });
  }, [searchQuery, filterCategory]);

  return (
    <AppLayout>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Kartu Virtual</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">myBCA Platinum</h2>
                </div>
                <Wallet className="text-cyan-300" />
              </div>
              <div className="mt-8 space-y-4 rounded-[2rem] bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Nama Pemilik</span>
                  <span className="font-semibold">Nadia R.</span>
                </div>
                <div className="text-lg font-semibold tracking-[0.28em]">1234 5678 9012 3456</div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Valid Thru 06/29</span>
                  <span>VISA</span>
                </div>
              </div>
            </Card>
            <Card className="rounded-[2rem] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Total Saldo</p>
                  <p className="mt-2 text-3xl font-semibold text-white">Rp 98.742.500</p>
                </div>
                <span className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">Aktif</span>
              </div>
              <div className="mt-6 grid gap-4 rounded-[1.75rem] bg-slate-900/70 p-5">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Tabungan</span>
                  <span className="font-semibold text-white">Rp 74.180.600</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Investasi</span>
                  <span className="font-semibold text-white">Rp 24.561.900</span>
                </div>
              </div>
            </Card>
          </div>

          <Card className="rounded-[2rem] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Pengeluaran Bulanan</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Analisis transaksi 30 hari terakhir</h3>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-slate-900/80 px-4 py-3 text-sm text-slate-200">
                <Activity size={16} />
                Real-time insights
              </div>
            </div>
            <div className="mt-8 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" tickFormatter={(value) => `Rp ${value / 1000000}J`} />
                  <Tooltip formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`} contentStyle={{ background: 'rgba(15,23,42,0.95)', borderRadius: 20, border: 'none' }} />
                  <Area type="monotone" dataKey="amount" stroke="#22d3ee" fillOpacity={1} fill="url(#balanceGradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="rounded-[2rem] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Aksi Cepat</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Percepat transaksi Anda</h3>
              </div>
              <Button variant="secondary">Lihat Semua</Button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button key={action.label} className="group rounded-[1.75rem] border border-white/10 bg-slate-900/75 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/90">
                    <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300 transition group-hover:bg-cyan-400/15">
                      <Icon size={20} />
                    </div>
                    <p className="mt-4 text-lg font-semibold text-white">{action.label}</p>
                    <p className="mt-2 text-sm text-slate-400">Kelola pembayaran dan transfer dengan cepat.</p>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="rounded-[2rem] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Cari Transaksi</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Riwayat terbaru</h3>
              </div>
              <Filter className="text-cyan-300" />
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-3">
              <Search className="text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cari transaksi"
                className="w-full border-none bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['All', 'Transfer', 'Gaji', 'Tagihan', 'Top Up', 'Promo'].map((category) => (
                <button
                  key={category}
                  onClick={() => setFilterCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    filterCategory === category ? 'bg-cyan-500/15 text-cyan-200' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              {filteredTransactions.slice(0, 5).map((tx) => (
                <div key={tx.id} className="rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{tx.title}</p>
                      <p className="text-sm text-slate-500">{tx.subtitle}</p>
                    </div>
                    <span className={`text-sm font-semibold ${tx.type === 'in' ? 'text-emerald-300' : 'text-rose-300'}`}>{tx.amount}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span>{tx.date}</span>
                    <span>{tx.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="rounded-[2rem] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Notifikasi</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Update akun</h3>
              </div>
              <div className="rounded-full bg-slate-900/80 px-3 py-2 text-xs text-slate-300">Terbaru</div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-[1.75rem] bg-slate-900/80 p-4">
                <p className="text-sm text-slate-300">Transfer ke BRI berhasil, saldo Anda telah terupdate.</p>
                <p className="mt-2 text-xs text-slate-500">5 menit yang lalu</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-900/80 p-4">
                <p className="text-sm text-slate-300">Promo cashback QRIS aktif sampai akhir bulan.</p>
                <p className="mt-2 text-xs text-slate-500">1 jam yang lalu</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-[2rem] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Ringkasan Akun</p>
                <p className="mt-2 text-white">{formatAccount('1234567890123456')}</p>
              </div>
              <div className="rounded-3xl bg-cyan-500/10 px-3 py-2 text-sm text-cyan-300">Premium</div>
            </div>
            <div className="mt-6 grid gap-4 rounded-[1.75rem] bg-slate-900/90 p-5">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-300">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white">Keamanan 2FA</p>
                  <p className="text-sm">Akun dilindungi autentikasi tambahan.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-300">
                  <Users size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white">Dukungan 24/7</p>
                  <p className="text-sm">Tim support siap membantu kapan saja.</p>
                </div>
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </AppLayout>
  );
}
