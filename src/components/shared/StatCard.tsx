import React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  source?: string;
  asOf?: string;
  sourceLabel?: string;
  asOfLabel?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  source,
  asOf,
  sourceLabel = "Source",
  asOfLabel = "as of",
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow">
    <div className="text-primary-700 mb-2">{icon}</div>
    <div className="text-2xl font-bold text-gray-900">{value}</div>
    <div className="text-sm text-gray-500 mt-1">{label}</div>
    {source && (
      <div className="text-[10px] text-gray-400 mt-2 leading-tight">
        {sourceLabel}: {source}
        {asOf && (
          <>
            <br />
            {asOfLabel}: {asOf}
          </>
        )}
      </div>
    )}
  </div>
);
