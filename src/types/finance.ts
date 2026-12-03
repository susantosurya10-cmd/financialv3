export type TransactionType = 'income' | 'expense';

export type PeriodMode = 'monthly' | 'custom';

export type QuickRangePreset = '2w' | '1m' | '2m' | '3m' | 'custom';

export interface DateRangeInfo {
  mode: PeriodMode;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  label: string;     // Human-readable label, e.g. "Desember 2026" or "19 Nov – 2 Des 2026"
  daysCount: number;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon?: string;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: TransactionType;
  categoryId: string;
  categoryName: string;
  amount: number; // in Rupiah (positive integer)
  wallet: string; // e.g. "Tunai / Kas", "BCA", "Mandiri", "GoPay"
  notes: string;
  createdAt: number;
}

export interface CategorySummaryItem {
  id: string;
  name: string;
  total: number;
  count: number;
  percentage: number;
  color: string;
}

export interface PeriodStats {
  periodLabel: string;
  startDate: string;
  endDate: string;
  daysCount: number;
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  savingsRate: number; // percentage
  transactionCount: number;
  incomeCategories: CategorySummaryItem[];
  expenseCategories: CategorySummaryItem[];
}
