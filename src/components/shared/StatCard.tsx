import React, { useState, useEffect, useRef } from "react";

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

  const cardRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const rawStr = value.toString().replace(/,/g, "");
    const target = parseFloat(rawStr);

    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    // Check if prefers reduced motion
    const prefersReducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("theme-reduce-motion");

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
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
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={cardRef}
      className="bento-card p-5 flex flex-col items-center text-center group cursor-default relative overflow-hidden bg-white"
    >
      <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-800 group-hover:bg-[#0a1528] group-hover:text-amber-400 flex items-center justify-center mb-3 transition-colors shadow-2xs border border-slate-200">
        {icon}
      </div>

      <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-mono">
        {displayValue}
      </div>

      <div className="text-xs sm:text-sm font-extrabold text-slate-700 mt-1 leading-snug">
        {label}
      </div>

      {trend && (
        <span className="mt-2 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          {trend}
        </span>
      )}

      {source && (
        <div className="text-[10px] text-slate-500 mt-2.5 pt-2 border-t border-slate-100 w-full leading-tight font-medium">
          <span className="font-bold text-slate-600">{sourceLabel}:</span> {source}
          {asOf && (
            <span className="block text-slate-500">
              {asOfLabel}: {asOf}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
