export const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

export const WALLET_PRESETS = [
  'Tunai / Kas Fisik',
  'BCA',
  'Bank Mandiri',
  'BRI',
  'BNI',
  'BSI',
  'Jago / Seabank',
  'GoPay',
  'OVO',
  'DANA',
  'ShopeePay',
  'Lainnya',
];

/**
 * Format a number into standard Indonesian Rupiah: Rp 1.500.000
 */
export function formatRupiah(amount: number): string {
  const rounded = Math.round(Math.abs(amount));
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rounded);

  return formatted.replace('IDR', 'Rp').trim();
}

/**
 * Format a number into compact Rupiah representation: Rp 1,5 jt
 */
export function formatRupiahCompact(amount: number): string {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) {
    return `Rp ${(abs / 1_000_000_000).toFixed(1).replace('.', ',')} M`;
  }
  if (abs >= 1_000_000) {
    return `Rp ${(abs / 1_000_000).toFixed(1).replace('.', ',')} jt`;
  }
  if (abs >= 1_000) {
    return `Rp ${(abs / 1_000).toFixed(0)} rb`;
  }
  return formatRupiah(amount);
}

/**
 * Format ISO date "2026-11-05" to "5 November 2026"
 */
export function formatDateIndonesian(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  return `${day} ${MONTH_NAMES_ID[month - 1]} ${year}`;
}

/**
 * Format ISO date "2026-11-05" to short version: "5 Nov 2026"
 */
export function formatDateShort(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  return `${day} ${MONTH_SHORT_ID[month - 1]} ${year}`;
}

/**
 * Format Date object to YYYY-MM-DD in local timezone
 */
export function toIsoDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get today's date formatted as YYYY-MM-DD
 */
export function getTodayDateString(): string {
  return toIsoDateString(new Date());
}

/**
 * Compute start/end YYYY-MM-DD for a given month (0-11) and year
 */
export function getMonthDateBounds(month: number, year: number): { startDate: string; endDate: string; daysCount: number } {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  return {
    startDate: toIsoDateString(start),
    endDate: toIsoDateString(end),
    daysCount: end.getDate(),
  };
}

/**
 * Compute inclusive days count between two YYYY-MM-DD dates
 */
export function countDaysInclusive(startDate: string, endDate: string): number {
  if (!startDate || !endDate) return 0;
  const s = new Date(`${startDate}T00:00:00`);
  const e = new Date(`${endDate}T00:00:00`);
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff + 1 : 0;
}

/**
 * Subtract N days or months from today to compute preset ranges (inclusive of today)
 */
export function getQuickRangeDates(preset: '2w' | '1m' | '2m' | '3m'): { startDate: string; endDate: string } {
  const end = new Date();
  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate());

  if (preset === '2w') {
    start.setDate(start.getDate() - 13); // 14 days inclusive
  } else if (preset === '1m') {
    start.setMonth(start.getMonth() - 1);
    start.setDate(start.getDate() + 1);
  } else if (preset === '2m') {
    start.setMonth(start.getMonth() - 2);
    start.setDate(start.getDate() + 1);
  } else if (preset === '3m') {
    start.setMonth(start.getMonth() - 3);
    start.setDate(start.getDate() + 1);
  }

  return {
    startDate: toIsoDateString(start),
    endDate: toIsoDateString(end),
  };
}
