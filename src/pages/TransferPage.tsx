import { Banknote, ChevronDown, CheckCircle2, ClipboardList } from 'lucide-react';
import { useState } from 'react';
import AppLayout from '../layouts/AppLayout';
import Button from '../components/Button';
import Card from '../components/Card';
import { bankOptions, transactions } from '../data/mock';
import useAppStore from '../store/useStore';
import { formatCurrency } from '../utils/format';

export default function TransferPage() {
  const [receiver, setReceiver] = useState('Nadia R.');
  const [account, setAccount] = useState('021234567890');
  const [amount, setAmount] = useState(1250000);
  const [note, setNote] = useState('Bayar sewa kantor bulan Mei');
  const [showModal, setShowModal] = useState(false);
  const [selectedBank, setSelectedBank] = useAppStore((state) => [state.selectedBank, state.setSelectedBank]);
  const addTransaction = useAppStore((state) => state.addTransaction);
  const addToast = useAppStore((state) => state.addToast);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = () => {
    setShowModal(false);
    addTransaction({
      id: `tx-${Date.now()}`,
      title: `Transfer ke ${selectedBank.name}`,
      subtitle: note,
      date: '24 Mei 2026',
      amount: `-Rp ${amount.toLocaleString('id-ID')}`,
      type: 'out',
      category: 'Transfer',
    });
    addToast('Transfer berhasil dilakukan.', 'success');
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-[2rem] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Transfer</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Kirim dana cepat dan aman</h2>
              </div>
              <div className="rounded-3xl bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">Realtime</div>
            </div>
            <p className="mt-4 max-w-2xl text-slate-400">Isi detail penerima, pilih bank tujuan, dan konfirmasi transfer Anda dalam hitungan detik.</p>
          </Card>
          <Card className="rounded-[2rem] p-6">
            <div className="space-y-4">
              <div className="rounded-[1.75rem] bg-slate-900/80 p-5 text-white">
                <p className="text-sm text-slate-400">Saldo tersedia</p>
                <p className="mt-3 text-3xl font-semibold">Rp 98.742.500</p>
              </div>
              <div className="grid gap-3 rounded-[1.75rem] bg-slate-900/80 p-5 text-slate-300">
                <div className="flex items-center gap-3">
                  <Banknote size={18} />
                  <span>Bank tujuan: {selectedBank.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <ClipboardList size={18} />
                  <span>Metode transfer instan 24/7.</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="rounded-[2rem] p-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                Nama Penerima
                <input value={receiver} onChange={(event) => setReceiver(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                No. Rekening
                <input value={account} onChange={(event) => setAccount(event.target.value)} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                Bank Tujuan
                <div className="relative rounded-3xl border border-white/10 bg-slate-950/80 p-3 text-white">
                  <select value={selectedBank.code} onChange={(event) => setSelectedBank(bankOptions.find((bank) => bank.code === event.target.value)!)} className="w-full appearance-none bg-transparent text-sm outline-none">
                    {bankOptions.map((bank) => (
                      <option key={bank.code} value={bank.code}>{bank.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                Nominal
                <input type="number" value={amount} onChange={(event) => setAmount(Number(event.target.value))} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
              </label>
            </div>

            <label className="space-y-2 text-sm text-slate-300">
              Catatan Transfer
              <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-slate-900/80 p-5 text-slate-300">
                <p className="text-sm">Auto receiver name</p>
                <p className="mt-3 text-lg font-semibold text-white">{receiver}</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-900/80 p-5 text-slate-300">
                <p className="text-sm">Ringkasan pembayaran</p>
                <p className="mt-3 text-lg font-semibold text-white">{formatCurrency(amount)}</p>
              </div>
            </div>
            <Button type="submit">Konfirmasi Transfer</Button>
          </form>
        </Card>
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <Card className="max-w-lg space-y-6 rounded-[2rem] p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                <CheckCircle2 size={28} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Konfirmasi</p>
                <h3 className="text-2xl font-semibold text-white">Periksa detail transfer Anda</h3>
              </div>
            </div>
            <div className="space-y-4 rounded-[1.75rem] bg-slate-900/80 p-5 text-slate-300">
              <div className="flex justify-between text-sm"><span>Nama penerima</span><span>{receiver}</span></div>
              <div className="flex justify-between text-sm"><span>Bank tujuan</span><span>{selectedBank.name}</span></div>
              <div className="flex justify-between text-sm"><span>Nomor rekening</span><span>{account}</span></div>
              <div className="flex justify-between text-sm"><span>Nominal</span><span className="font-semibold text-white">{formatCurrency(amount)}</span></div>
              <div className="flex justify-between text-sm"><span>Catatan</span><span>{note}</span></div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="ghost" type="button" onClick={() => setShowModal(false)}>Batal</Button>
              <Button type="button" onClick={handleConfirm}>Konfirmasi</Button>
            </div>
          </Card>
        </div>
      ) : null}
    </AppLayout>
  );
}
