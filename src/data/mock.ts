import type { BankOption, Faq, Feature, Promo, StatCard, Testimonial, Transaction } from '../types';

export const features: Feature[] = [
  { title: 'Transfer Instan', description: 'Transfer antar bank 24/7 dengan validasi cepat.', icon: 'Send' },
  { title: 'Top Up e-Wallet', description: 'Isi saldo e-wallet, pulsa, dan voucher secara otomatis.', icon: 'CreditCard' },
  { title: 'Bayar Tagihan', description: 'Listrik, internet, dan cicilan semua dalam satu tempat.', icon: 'FileText' },
  { title: 'Keamanan Premium', description: 'Autentikasi dua langkah untuk setiap transaksi.', icon: 'ShieldCheck' },
];

export const stats: StatCard[] = [
  { label: 'Total Saldo', value: 'Rp 98.742.500', change: '+24% sejak bulan lalu' },
  { label: 'Transaksi bulan ini', value: '143', change: '+8 transaksi' },
  { label: 'Reward', value: 'Rp 2.450.000', change: 'Poin loyalty naik 16%' },
];

export const promos: Promo[] = [
  { title: 'Diskon 30% Top Up Pulsa', subtitle: 'Eksklusif untuk pengguna myBCA Premier.', badge: 'Terbaru' },
  { title: 'Cashback Tagihan', subtitle: 'Bayar listrik dan internet, dapatkan cashback.', badge: 'Favorit' },
  { title: 'Keuntungan QRIS', subtitle: 'Bayar merchant tanpa biaya admin.', badge: 'Promo' },
];

export const testimonials: Testimonial[] = [
  { name: 'Sasha Putri', position: 'Product Designer', quote: 'Antarmuka myBCA terasa sangat rapi dan responsif. Serasa aplikasi bank premium.' },
  { name: 'Arif Setiawan', position: 'Freelancer', quote: 'Semua transaksi jadi cepat, saya suka tampilan dashboard-nya.' },
  { name: 'Nadia Firmansyah', position: 'Founder', quote: 'Fitur transfer dan QRIS sangat mulus. Sangat cocok untuk gaya hidup modern.' },
];

export const faqs: Faq[] = [
  { question: 'Bagaimana cara aktivasi myBCA?', answer: 'Daftar dengan email, verifikasi, lalu masuk dengan OTP untuk keamanan tambahan.' },
  { question: 'Apakah biaya admin dikenakan?', answer: 'Tidak ada biaya tambahan untuk transfer dalam jaringan myBCA dan pembayaran QRIS.' },
  { question: 'Bisakah saya mengubah profil kapan saja?', answer: 'Ya, Anda dapat memperbarui profil dan pengaturan keamanan di halaman Profil.' },
];

export const transactions: Transaction[] = [
  { id: 't1', title: 'Transfer ke BRI', subtitle: 'Pembayaran sewa kantor', date: '23 Mei 2026', amount: '-Rp 3.250.000', type: 'out', category: 'Transfer' },
  { id: 't2', title: 'Setoran Gaji', subtitle: 'PT Digital Nusantara', date: '22 Mei 2026', amount: '+Rp 12.500.000', type: 'in', category: 'Gaji' },
  { id: 't3', title: 'Bayar Listrik', subtitle: 'PLN Prabayar', date: '21 Mei 2026', amount: '-Rp 760.000', type: 'out', category: 'Tagihan' },
  { id: 't4', title: 'Top Up OVO', subtitle: 'Saldo digital', date: '20 Mei 2026', amount: '-Rp 250.000', type: 'out', category: 'Top Up' },
  { id: 't5', title: 'Rembusan Cashback', subtitle: 'Promo belanja', date: '19 Mei 2026', amount: '+Rp 125.000', type: 'in', category: 'Promo' },
];

export const bankOptions: BankOption[] = [
  { name: 'BCA', code: 'BCA' },
  { name: 'Mandiri', code: 'MANDIRI' },
  { name: 'BRI', code: 'BRI' },
  { name: 'BNI', code: 'BNI' },
];
