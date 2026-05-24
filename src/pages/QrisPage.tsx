import { CheckCircle2, ImagePlus, QrCode, RotateCcw, Wallet } from 'lucide-react';
import { useState } from 'react';
import AppLayout from '../layouts/AppLayout';
import Button from '../components/Button';
import Card from '../components/Card';
import useAppStore from '../store/useStore';

export default function QrisPage() {
  const [amount, setAmount] = useState(350000);
  const [fileName, setFileName] = useState('');
  const [completed, setCompleted] = useState(false);
  const addToast = useAppStore((state) => state.addToast);

  const handlePay = () => {
    setCompleted(true);
    addToast('Pembayaran QRIS berhasil.', 'success');
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setFileName(file.name);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card className="rounded-[2rem] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">QRIS Payment</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Bayar dengan pemindai QRIS</h2>
            </div>
            <div className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm text-cyan-200">Aman & tanpa biaya admin</div>
          </div>
          <p className="mt-4 max-w-2xl text-slate-400">Unggah QR code atau gunakan pemindai untuk menyelesaikan pembayaran dengan cepat dan elegan.</p>
        </Card>

        <Card className="rounded-[2rem] p-6">
          <div className="grid gap-6 xl:grid-cols-[0.95fr_0.75fr]">
            <div className="space-y-5">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-center">
                <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300">
                  <QrCode size={48} />
                </div>
                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-400">QRIS Scanner</p>
                <p className="mt-2 text-lg font-semibold text-white">Arahkan kamera ke QR code merchant atau unggah file.</p>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-slate-300">
                <label className="flex cursor-pointer flex-col gap-3 rounded-[1.75rem] border border-dashed border-white/10 bg-slate-900/80 p-6 text-center transition hover:border-cyan-400/40">
                  <ImagePlus size={24} className="mx-auto text-cyan-300" />
                  <div>
                    <p className="text-sm font-semibold text-white">Unggah gambar QR</p>
                    <p className="mt-2 text-sm text-slate-400">{fileName || 'Pilih file QRIS untuk memproses pembayaran.'}</p>
                  </div>
                  <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="space-y-5 rounded-[2rem] bg-slate-900/80 p-6 text-slate-300">
              <div className="rounded-[1.75rem] bg-slate-950/80 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Ringkasan Pembayaran</p>
                <div className="mt-4 flex items-center justify-between gap-3 text-white">
                  <span>Merchant QRIS</span>
                  <span className="font-semibold">Rp {amount.toLocaleString('id-ID')}</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">Sudah termasuk pajak dan fee layanan.</p>
              </div>
              <div className="space-y-3">
                <div className="rounded-[1.75rem] bg-slate-950/80 p-5">
                  <p className="text-sm text-slate-400">Saldo Akun</p>
                  <p className="mt-2 text-xl font-semibold text-white">Rp 98.742.500</p>
                </div>
                <div className="rounded-[1.75rem] bg-cyan-500/10 p-5 text-slate-200">
                  <p className="text-sm">Status transaksi</p>
                  <p className="mt-2 font-semibold text-white">{completed ? 'Berhasil' : 'Menunggu'} </p>
                </div>
              </div>
              <Button type="button" onClick={handlePay}>{completed ? 'Lihat Ringkasan' : 'Bayar Sekarang'}</Button>
              <button className="flex items-center justify-center gap-2 rounded-3xl border border-white/10 bg-transparent px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white">
                <RotateCcw size={18} /> Refresh QRIS
              </button>
            </div>
          </div>
        </Card>

        {completed ? (
          <Card className="rounded-[2rem] p-6">
            <div className="flex items-center gap-4 rounded-[1.75rem] bg-emerald-500/10 p-5 text-emerald-200">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-300">
                <CheckCircle2 size={28} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">Sukses</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Pembayaran QRIS berhasil diproses</h3>
                <p className="mt-2 text-slate-300">Tenggat waktu selesai, terima kasih sudah bertransaksi dengan myBCA.</p>
              </div>
            </div>
          </Card>
        ) : null}
      </div>
    </AppLayout>
  );
}
