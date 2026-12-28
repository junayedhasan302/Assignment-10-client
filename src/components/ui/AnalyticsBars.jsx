'use client';

export default function AnalyticsBars({ items = [], valueKey = 'value', labelKey = 'label', formatValue = (v) => String(v), emptyText = 'No data available yet.' }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-xs text-zinc-500">{emptyText}</p>;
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
              <span className="font-medium text-zinc-800">{item[labelKey]}</span>
              <span className="font-bold text-[#0f3d3e]">{formatValue(raw, item)}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full rounded-full bg-[#0f3d3e] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
