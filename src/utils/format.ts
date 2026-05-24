export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

export const formatAccount = (account: string) => `${account.slice(0, 4)} •••• ${account.slice(-4)}`;
