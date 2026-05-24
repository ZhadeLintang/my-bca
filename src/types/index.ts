export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
}

export interface Promo {
  title: string;
  subtitle: string;
  badge: string;
}

export interface Testimonial {
  name: string;
  position: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export type TransactionType = 'in' | 'out';

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  amount: string;
  type: TransactionType;
  category: string;
}

export interface BankOption {
  name: string;
  code: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

export interface UserProfile {
  name: string;
  account: string;
  email: string;
  phone: string;
}
