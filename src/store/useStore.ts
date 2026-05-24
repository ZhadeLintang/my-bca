import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BankOption, ToastItem, Transaction, UserProfile } from '../types';
import { bankOptions, transactions } from '../data/mock';

interface AppState {
  user: UserProfile;
  theme: 'dark' | 'light';
  transactions: Transaction[];
  selectedBank: BankOption;
  toasts: ToastItem[];
  isAuthenticated: boolean;
  isLoading: boolean;
  searchQuery: string;
  filterCategory: string;
  login: (email: string, account: string) => void;
  logout: () => void;
  toggleTheme: () => void;
  addToast: (message: string, type?: ToastItem['type']) => void;
  setSearchQuery: (query: string) => void;
  setFilterCategory: (category: string) => void;
  setSelectedBank: (bank: BankOption) => void;
  addTransaction: (transaction: Transaction) => void;
}

const defaultUser: UserProfile = {
  name: 'Nadia R.',
  account: '1234 5678 9012 3456',
  email: 'nadia@mybca.co.id',
  phone: '+62 812-3456-7890',
};

const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: defaultUser,
      theme: 'dark',
      transactions,
      selectedBank: bankOptions[0],
      toasts: [],
      isAuthenticated: false,
      isLoading: false,
      searchQuery: '',
      filterCategory: 'All',
      login: (email, account) => {
        set({ isAuthenticated: true, user: { ...defaultUser, email, account }, isLoading: true });
        setTimeout(() => {
          get().addToast('Berhasil masuk ke myBCA', 'success');
          set({ isLoading: false });
        }, 450);
      },
      logout: () => {
        set({ isAuthenticated: false });
        get().addToast('Anda keluar dari akun', 'info');
      },
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      addToast: (message, type = 'success') => {
        const newToast: ToastItem = { id: Date.now().toString(), message, type };
        set((state) => ({ toasts: [newToast, ...state.toasts].slice(0, 3) }));
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== newToast.id) }));
        }, 3500);
      },
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterCategory: (category) => set({ filterCategory: category }),
      setSelectedBank: (bank) => set({ selectedBank: bank }),
      addTransaction: (transaction) => set((state) => ({ transactions: [transaction, ...state.transactions] })),
    }),
    {
      name: 'mybca-storage',
      partialize: (state) => ({ user: state.user, theme: state.theme, isAuthenticated: state.isAuthenticated }),
    },
  ),
);

export default useAppStore;
