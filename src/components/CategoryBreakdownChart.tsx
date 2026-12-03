import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Layers, PieChart } from 'lucide-react';
import { CategorySummaryItem, PeriodStats } from '../types/finance';
import { formatRupiah, formatRupiahCompact } from '../utils/formatters';

interface CategoryBreakdownChartProps {
  stats: PeriodStats;
  onSelectCategoryFilter?: (categoryId: string) => void;
  selectedCategoryFilter?: string | null;
}

interface CategoryDonutChartProps {
  items: CategorySummaryItem[];
  totalAmount: number;
  emptyLabel: string;
  accentColor: 'rose' | 'emerald';
  selectedCategoryFilter?: string | null;
  onSelectCategoryFilter?: (categoryId: string) => void;
}

const CategoryDonutChart: React.FC<CategoryDonutChartProps> = ({
  items,
  totalAmount,
  emptyLabel,
  accentColor,
  selectedCategoryFilter,
  onSelectCategoryFilter,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (items.length === 0 || totalAmount <= 0) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-center">
        <div className="w-36 h-36 rounded-full border-[14px] border-slate-100 flex items-center justify-center">
          <PieChart className="w-7 h-7 text-slate-300" />
        </div>
        <p className="mt-3 text-xs text-slate-400">{emptyLabel}</p>
      </div>
    );
  }

  const size = 184;
  const center = size / 2;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const gap = items.length > 1 ? 2.5 : 0;

  // Determine which item to highlight in the center readout
  const activeItem =
    items.find((i) => i.id === hoveredId) ||
    items.find((i) => i.id === selectedCategoryFilter) ||
    null;

  let accumulatedOffset = 0;

  return (
    <div className="flex flex-col items-center py-2">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible -rotate-90"
          role="img"
          aria-label="Diagram lingkaran distribusi kategori"
        >
          {/* Background track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={24}
          />

          {items.map((item) => {
            const fraction = Math.max(0, item.percentage) / 100;
            const segmentLen = fraction * circumference;
            const visibleLen = Math.max(1, segmentLen - gap);
            const dashOffset = -accumulatedOffset;
            accumulatedOffset += segmentLen;

            const isHighlighted =
              hoveredId === item.id || selectedCategoryFilter === item.id;
            const isDimmed =
              (hoveredId && hoveredId !== item.id) ||
              (!hoveredId && selectedCategoryFilter && selectedCategoryFilter !== item.id && items.some((i) => i.id === selectedCategoryFilter));

            return (
              <circle
                key={item.id}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={isHighlighted ? 29 : 24}
                strokeDasharray={`${visibleLen} ${circumference - visibleLen}`}
                strokeDashoffset={dashOffset}
                className="transition-all duration-150 cursor-pointer"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectCategoryFilter?.(item.id)}
              >
                <title>
                  {item.name}: {formatRupiah(item.total)} ({item.percentage.toFixed(1)}%)
                </title>
              </circle>
            );
          })}
        </svg>

        {/* Center Summary Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-5 text-center">
          {activeItem ? (
            <>
              <span className="text-[11px] font-semibold text-slate-600 line-clamp-1 max-w-[100px]">
                {activeItem.name}
              </span>
              <span className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                {formatRupiahCompact(activeItem.total)}
              </span>
              <span
                className={`text-[11px] font-bold font-mono tabular-nums ${
                  accentColor === 'rose' ? 'text-rose-600' : 'text-emerald-600'
                }`}
              >
                {activeItem.percentage.toFixed(1)}%
              </span>
            </>
          ) : (
            <>
              <span className="text-[11px] font-medium text-slate-400">
                {items.length} Kategori
              </span>
              <span className="text-sm font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                {formatRupiahCompact(totalAmount)}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">
                Klik irisan filter
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const CategoryBreakdownChart: React.FC<CategoryBreakdownChartProps> = ({
  stats,
  onSelectCategoryFilter,
  selectedCategoryFilter,
}) => {
  const hasExpenses = stats.expenseCategories.length > 0;
  const hasIncomes = stats.incomeCategories.length > 0;

  return (
    <div className="space-y-6">
      {/* Visual Cashflow Balance Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-800">
              Perbandingan Arus Kas ({stats.periodLabel})
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-emerald-700 font-mono tabular-nums">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
              Pemasukan: {formatRupiah(stats.totalIncome)}
            </span>
            <span className="flex items-center gap-1.5 text-rose-700 font-mono tabular-nums">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
              Pengeluaran: {formatRupiah(stats.totalExpense)}
            </span>
          </div>
        </div>

        {/* Ratio Stacked Bar */}
        {stats.totalIncome + stats.totalExpense > 0 ? (
          <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden flex">
            {stats.totalIncome > 0 && (
              <div
                className="bg-emerald-500 transition-all duration-300"
                style={{
                  width: `${(stats.totalIncome / (stats.totalIncome + stats.totalExpense)) * 100}%`,
                }}
                title={`Pemasukan: ${((stats.totalIncome / (stats.totalIncome + stats.totalExpense)) * 100).toFixed(1)}%`}
              />
            )}
            {stats.totalExpense > 0 && (
              <div
                className="bg-rose-500 transition-all duration-300"
                style={{
                  width: `${(stats.totalExpense / (stats.totalIncome + stats.totalExpense)) * 100}%`,
                }}
                title={`Pengeluaran: ${((stats.totalExpense / (stats.totalIncome + stats.totalExpense)) * 100).toFixed(1)}%`}
              />
            )}
          </div>
        ) : (
          <div className="w-full h-3.5 bg-slate-100 rounded-full text-center text-[11px] leading-none flex items-center justify-center text-slate-400">
            Belum ada transaksi pada periode ini
          </div>
        )}
      </div>

      {/* Side-by-Side Category Pie Charts & Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kolom 1: Diagram Lingkaran & Rincian Pengeluaran */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                  <ArrowDownRight className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Pengeluaran Untuk Apa Saja
                  </h3>
                  <p className="text-xs text-slate-500">
                    Diagram & rincian alokasi dana keluar
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-rose-600 font-mono tabular-nums">
                {formatRupiah(stats.totalExpense)}
              </span>
            </div>

            {/* Interactive Donut Chart */}
            <CategoryDonutChart
              items={stats.expenseCategories}
              totalAmount={stats.totalExpense}
              emptyLabel="Belum ada data pengeluaran pada periode ini."
              accentColor="rose"
              selectedCategoryFilter={selectedCategoryFilter}
              onSelectCategoryFilter={onSelectCategoryFilter}
            />

            {/* Category Breakdown List */}
            {hasExpenses && (
              <div className="space-y-2.5 mt-4">
                {stats.expenseCategories.map((item) => {
                  const isSelected = selectedCategoryFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectCategoryFilter?.(item.id)}
                      className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-rose-300 bg-rose-50/60 ring-1 ring-rose-300'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                        <span className="font-semibold text-slate-800 flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="truncate">{item.name}</span>
                          <span className="text-slate-400 font-normal shrink-0">
                            ({item.count}x)
                          </span>
                        </span>
                        <div className="text-right shrink-0">
                          <span className="font-bold text-slate-900 font-mono tabular-nums">
                            {formatRupiah(item.total)}
                          </span>
                          <span className="text-slate-500 ml-1.5 font-mono tabular-nums">
                            {item.percentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>

                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(100, Math.max(3, item.percentage))}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {selectedCategoryFilter && stats.expenseCategories.some((c) => c.id === selectedCategoryFilter) && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-600">Filter kategori pengeluaran aktif</span>
              <button
                type="button"
                onClick={() => onSelectCategoryFilter?.('')}
                className="text-emerald-700 hover:underline font-semibold cursor-pointer"
              >
                Hapus Filter
              </button>
            </div>
          )}
        </div>

        {/* Kolom 2: Diagram Lingkaran & Rincian Pemasukan */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Pemasukan Dari Mana Saja
                  </h3>
                  <p className="text-xs text-slate-500">
                    Diagram & rincian sumber pendapatan
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 font-mono tabular-nums">
                {formatRupiah(stats.totalIncome)}
              </span>
            </div>

            {/* Interactive Donut Chart */}
            <CategoryDonutChart
              items={stats.incomeCategories}
              totalAmount={stats.totalIncome}
              emptyLabel="Belum ada data pemasukan pada periode ini."
              accentColor="emerald"
              selectedCategoryFilter={selectedCategoryFilter}
              onSelectCategoryFilter={onSelectCategoryFilter}
            />

            {/* Category Breakdown List */}
            {hasIncomes && (
              <div className="space-y-2.5 mt-4">
                {stats.incomeCategories.map((item) => {
                  const isSelected = selectedCategoryFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectCategoryFilter?.(item.id)}
                      className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-emerald-300 bg-emerald-50/60 ring-1 ring-emerald-300'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                        <span className="font-semibold text-slate-800 flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="truncate">{item.name}</span>
                          <span className="text-slate-400 font-normal shrink-0">
                            ({item.count}x)
                          </span>
                        </span>
                        <div className="text-right shrink-0">
                          <span className="font-bold text-slate-900 font-mono tabular-nums">
                            {formatRupiah(item.total)}
                          </span>
                          <span className="text-slate-500 ml-1.5 font-mono tabular-nums">
                            {item.percentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>

                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(100, Math.max(3, item.percentage))}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {selectedCategoryFilter && stats.incomeCategories.some((c) => c.id === selectedCategoryFilter) && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-600">Filter kategori pemasukan aktif</span>
              <button
                type="button"
                onClick={() => onSelectCategoryFilter?.('')}
                className="text-emerald-700 hover:underline font-semibold cursor-pointer"
              >
                Hapus Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
