import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  CalendarRange,
  ArrowDownToLine,
} from 'lucide-react';
import { DateRangeInfo, PeriodMode, QuickRangePreset } from '../types/finance';
import { MONTH_NAMES_ID } from '../utils/formatters';

interface PeriodSelectorProps {
  periodMode: PeriodMode;
  onChangePeriodMode: (mode: PeriodMode) => void;
  selectedMonth: number;
  selectedYear: number;
  onSelectMonth: (month: number) => void;
  onSelectYear: (year: number) => void;
  customStartDate: string;
  customEndDate: string;
  activeQuickPreset: QuickRangePreset;
  onSelectQuickPreset: (preset: '2w' | '1m' | '2m' | '3m') => void;
  onChangeCustomDates: (startDate: string, endDate: string) => void;
  activeRange: DateRangeInfo;
  onDownloadPdf: () => void;
  isDownloadingPdf?: boolean;
}

const QUICK_PRESETS: Array<{ id: '2w' | '1m' | '2m' | '3m'; label: string }> = [
  { id: '2w', label: '2 Minggu' },
  { id: '1m', label: '1 Bulan' },
  { id: '2m', label: '2 Bulan' },
  { id: '3m', label: '3 Bulan' },
];

export const PeriodSelector: React.FC<PeriodSelectorProps> = ({
  periodMode,
  onChangePeriodMode,
  selectedMonth,
  selectedYear,
  onSelectMonth,
  onSelectYear,
  customStartDate,
  customEndDate,
  activeQuickPreset,
  onSelectQuickPreset,
  onChangeCustomDates,
  activeRange,
  onDownloadPdf,
  isDownloadingPdf = false,
}) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const isCurrentMonth = selectedMonth === currentMonth && selectedYear === currentYear;

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      onSelectMonth(11);
      onSelectYear(selectedYear - 1);
    } else {
      onSelectMonth(selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      onSelectMonth(0);
      onSelectYear(selectedYear + 1);
    } else {
      onSelectMonth(selectedMonth + 1);
    }
  };

  const handleResetToCurrent = () => {
    onSelectMonth(currentMonth);
    onSelectYear(currentYear);
  };

  const years = Array.from({ length: 6 }, (_, i) => currentYear - 4 + i);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3.5">
      {/* Row 1: Mode Switcher + Summary Label + PDF Action */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        {/* Segmented Switcher: Per Bulan vs Rentang Bebas */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => onChangePeriodMode('monthly')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                periodMode === 'monthly'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>Per Bulan</span>
            </button>
            <button
              type="button"
              onClick={() => onChangePeriodMode('custom')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                periodMode === 'custom'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5 text-emerald-600" />
              <span>Rentang Bebas</span>
            </button>
          </div>

          {/* Monthly Picker Inline on Desktop when mode === 'monthly' */}
          {periodMode === 'monthly' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  title="Bulan Sebelumnya"
                  className="p-1.5 rounded-md text-slate-600 hover:text-slate-900 hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  <select
                    value={selectedMonth}
                    onChange={(e) => onSelectMonth(Number(e.target.value))}
                    aria-label="Pilih bulan"
                    className="bg-transparent text-sm font-bold text-slate-900 focus:outline-hidden cursor-pointer"
                  >
                    {MONTH_NAMES_ID.map((m, idx) => (
                      <option key={m} value={idx}>
                        {m}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedYear}
                    onChange={(e) => onSelectYear(Number(e.target.value))}
                    aria-label="Pilih tahun"
                    className="bg-transparent text-sm font-bold text-slate-700 focus:outline-hidden cursor-pointer"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  title="Bulan Berikutnya"
                  className="p-1.5 rounded-md text-slate-600 hover:text-slate-900 hover:bg-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {!isCurrentMonth && (
                <button
                  type="button"
                  onClick={handleResetToCurrent}
                  className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Bulan Ini
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Active Period Info + PDF Export */}
        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          <div className="text-xs text-slate-500">
            Periode:{' '}
            <strong className="text-slate-800">{activeRange.label}</strong>{' '}
            <span className="text-slate-400">({activeRange.daysCount} hari)</span>
          </div>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isDownloadingPdf}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 active:bg-slate-100 transition-colors shadow-2xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <ArrowDownToLine className="w-4 h-4 text-emerald-600" />
            <span>{isDownloadingPdf ? 'Menyiapkan PDF...' : 'Unduh Laporan PDF'}</span>
          </button>
        </div>
      </div>

      {/* Row 2: Custom Date Range Controls (shown when mode === 'custom') */}
      {periodMode === 'custom' && (
        <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Pilih Cepat:
            </span>
            {QUICK_PRESETS.map((preset) => {
              const isSelected = activeQuickPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectQuickPreset(preset.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Manual Start & End Date Inputs */}
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="font-medium">Dari:</span>
              <input
                type="date"
                value={customStartDate}
                max={customEndDate || undefined}
                onChange={(e) => onChangeCustomDates(e.target.value, customEndDate)}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              />
            </label>
            <span className="text-slate-400 text-xs">–</span>
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="font-medium">Sampai:</span>
              <input
                type="date"
                value={customEndDate}
                min={customStartDate || undefined}
                onChange={(e) => onChangeCustomDates(customStartDate, e.target.value)}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
