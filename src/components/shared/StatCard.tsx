import React, { useState, useEffect } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  source?: string;
  asOf?: string;
  sourceLabel?: string;
  asOfLabel?: string;
  trend?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  source,
  asOf,
  sourceLabel = "Source",
  asOfLabel = "as of",
  trend,
}) => {
  const [displayValue, setDisplayValue] = useState<string | number>(() => {
    if (typeof value === "number") return 0;
    const parsed = parseInt(value.toString().replace(/,/g, ""), 10);
    return isNaN(parsed) ? value : 0;
  });

  useEffect(() => {
    const rawStr = value.toString().replace(/,/g, "");
    const target = parseFloat(rawStr);

    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * eased);

      if (value.toString().includes(",")) {
        setDisplayValue(current.toLocaleString());
      } else {
        setDisplayValue(current);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <div className="bento-card p-5 flex flex-col items-center text-center group cursor-default relative overflow-hidden bg-white">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 text-slate-900 group-hover:from-slate-900 group-hover:to-slate-800 group-hover:text-amber-400 flex items-center justify-center mb-3 transition-all duration-300 shadow-2xs border border-slate-200/80">
        {icon}
      </div>

      <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-mono">
        {displayValue}
      </div>

      <div className="text-xs sm:text-sm font-extrabold text-slate-600 mt-1 leading-snug">
        {label}
      </div>

      {trend && (
        <span className="mt-2 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          {trend}
        </span>
      )}

      {source && (
        <div className="text-[10px] text-slate-400 mt-2.5 pt-2 border-t border-slate-100 w-full leading-tight font-medium">
          <span className="font-bold text-slate-500">{sourceLabel}:</span> {source}
          {asOf && (
            <span className="block text-slate-400">
              {asOfLabel}: {asOf}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
