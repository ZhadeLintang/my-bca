import { ArrowRight, ShieldCheck, TrendingUp, Users, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { features, faqs, promos, stats, testimonials } from '../data/mock';
import Button from '../components/Button';
import Logo from '../components/Logo';
import Card from '../components/Card';

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden pb-24 pt-6 lg:pb-0">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
          <Logo />
          <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <a href="#fitur" className="hover:text-white">Fitur</a>
            <a href="#testimoni" className="hover:text-white">Testimoni</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <Link to="/login" className="rounded-full bg-white/10 px-4 py-2 transition hover:bg-white/15">Masuk</Link>
          </nav>
        </header>

        <section className="grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">
              <ShieldCheck size={16} />
              Solusi Banking Digital premium dengan keamanan tingkat lanjut
            </span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              myBCA: Pengalaman perbankan digital premium yang elegan, cepat, dan personal.
            </h1>
            <p className="max-w-2xl text-slate-300 sm:text-lg">
              Nikmati dashboard keuangan yang dirancang untuk kehidupan modern, dengan fitur terbaru, grafik analitik, dan layanan transaksi paling mudah di Indonesia.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login">
                <Button>Masuk Sekarang</Button>
              </Link>
              <Link to="/login">
                <Button variant="ghost">Daftar Gratis</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                  <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{stat.change}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-card absolute inset-0 -translate-y-6 transform rounded-[2.5rem] border border-white/10 p-6 shadow-glow" />
            <div className="relative z-10 space-y-5 rounded-[2.5rem] border border-white/10 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/40 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Saldo Akun</p>
                  <p className="mt-2 text-3xl font-semibold">Rp 98.742.500</p>
                </div>
                <button className="rounded-3xl bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15">Lihat</button>
              </div>
              <div className="grid gap-4 rounded-[2rem] bg-slate-900/90 p-5">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Saldo Utama</span>
                  <span className="font-semibold text-white">Rp 78.230.500</span>
                </div>
                <div className="h-1 rounded-full bg-slate-800">
                  <div className="h-1 w-4/5 rounded-full bg-cyan-400" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-slate-400">
                  <div className="rounded-3xl bg-slate-950/70 p-4">
                    <p className="font-semibold text-white">Transfer</p>
                    <p className="mt-1">24 transaksi</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/70 p-4">
                    <p className="font-semibold text-white">Tagihan</p>
                    <p className="mt-1">10 pembayaran</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 rounded-[2rem] bg-slate-900/80 p-5">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Grafik pengeluaran</span>
                  <span className="text-sm text-cyan-300">+18% bulan ini</span>
                </div>
                <div className="h-48 rounded-[1.75rem] bg-gradient-to-b from-cyan-500/20 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section id="fitur" className="space-y-6 py-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Keunggulan</p>
              <h2 className="text-3xl font-semibold text-white">Fitur perbankan lengkap untuk kehidupan digitalmu.</h2>
            </div>
            <p className="max-w-xl text-slate-400">Dari transfer, QRIS, top up, hingga analisis keuangan harian semuanya hadir di satu aplikasi.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                  {feature.icon === 'Send' && <ArrowRight size={20} />}
                  {feature.icon === 'CreditCard' && <CreditCard size={20} />}
                  {feature.icon === 'FileText' && <TrendingUp size={20} />}
                  {feature.icon === 'ShieldCheck' && <ShieldCheck size={20} />}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-slate-400">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-glow backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.26em] text-cyan-200">Promo Terbaru</span>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Dapatkan hadiah eksklusif setiap transaksi QRIS.</h3>
                </div>
                <button className="rounded-3xl bg-white/10 px-4 py-3 text-sm text-white hover:bg-white/15">Lihat Promo</button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {promos.map((promo) => (
                <div key={promo.title} className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
                  <span className="inline-flex rounded-full bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.28em] text-cyan-300">{promo.badge}</span>
                  <h4 className="mt-4 text-xl font-semibold text-white">{promo.title}</h4>
                  <p className="mt-2 text-slate-400">{promo.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-glow backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Testimonial</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Pengguna memberi nilai tinggi untuk pengalaman myBCA.</h3>
            <div className="mt-6 space-y-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="rounded-[1.75rem] bg-slate-900/80 p-5">
                  <p className="text-slate-300">“{testimonial.quote}”</p>
                  <div className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-400">
                    <span>{testimonial.name}</span>
                    <span>{testimonial.position}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="space-y-6 py-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Pertanyaan yang sering diajukan</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6">
                <h3 className="font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-slate-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 text-slate-400 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Logo />
              <p className="mt-4 max-w-xl text-sm text-slate-400">myBCA membawakan pengalaman perbankan digital premium Indonesia dengan tampilan modern, keamanan, dan fitur canggih.</p>
            </div>
            <div className="grid gap-2 text-sm">
              <span>© 2026 myBCA</span>
              <span>Privacy • Terms • Support</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
