'use client';

export default function AnalyticsBars({
  items = [],
  valueKey = 'value',
  labelKey = 'label',
  formatValue = (v) => String(v),
  emptyText = 'No data available yet.',
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-xs text-stone-500 dark:text-stone-400">{emptyText}</p>;
  }

  const maxVal = Math.max(1, ...items.map((item) => Number(item[valueKey] || 0)));

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const raw = Number(item[valueKey] || 0);
        const pct = Math.max(4, Math.round((raw / maxVal) * 100));
        return (
          <div key={`${item[labelKey]}-${idx}`} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-800 dark:text-stone-200">{item[labelKey]}</span>
              <span className="font-bold text-orange-600 dark:text-orange-400">{formatValue(raw, item)}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
              <div
                className="h-full rounded-full bg-orange-600 dark:bg-orange-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
